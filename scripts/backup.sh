#!/bin/sh

set -eu
umask 077

BACKUP_DIR="/backups"
LOCK_FILE="$BACKUP_DIR/.backup.lock"
INCOMPLETE_FILE=""

cleanup() {
	if [ -n "$INCOMPLETE_FILE" ]; then
		rm -f "$INCOMPLETE_FILE"
		INCOMPLETE_FILE=""
	fi
}

trap cleanup EXIT
trap 'cleanup; exit 130' INT
trap 'cleanup; exit 143' TERM

if command -v flock >/dev/null 2>&1; then
	exec 9>"$LOCK_FILE"
	if ! flock -n 9; then
		echo "Error: Another backup is already running" >&2
		exit 1
	fi
fi

TIMESTAMP=$(date -u +%Y%m%dT%H%M%SZ)
BACKUP_FILE="$BACKUP_DIR/backup_$TIMESTAMP.dump"
INCOMPLETE_FILE="$BACKUP_FILE.$$.part"

if ! pg_dump -w -Fc -f "$INCOMPLETE_FILE"; then
	echo "Error: Backup Failed" >&2
	exit 1
fi

if ! pg_restore --list "$INCOMPLETE_FILE" >/dev/null; then
	echo "Error: Backup Verification Failed" >&2
	exit 1
fi

mv "$INCOMPLETE_FILE" "$BACKUP_FILE"
INCOMPLETE_FILE=""
echo "Success: Backup created at $BACKUP_FILE"

if ! find "$BACKUP_DIR" -maxdepth 1 -type f \
	-name 'backup_*.dump' -mtime +6 -delete; then
	echo "Error: Retention Cleanup failed" >&2
	exit 1
fi
