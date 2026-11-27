#!/bin/sh

set -eu
umask 077

BACKUP_DIR="/backups"
TIMESTAMP=$(date -u +%Y%m%dT%H%M%SZ)
BACKUP_FILE="$BACKUP_DIR/backup_$TIMESTAMP.dump"
INCOMPLETE_FILE="$BACKUP_FILE.part"

echo "$BACKUP_FILE"

if ! pg_dump -w -Fc -f "$INCOMPLETE_FILE"; then
	echo "Error: Backup Failed" >&2
	rm -f "$INCOMPLETE_FILE"
	exit 1
fi

if ! pg_restore --list "$INCOMPLETE_FILE" > /dev/null; then
	echo "Error: Backup Verification Failed" >&2
	rm -f "$INCOMPLETE_FILE"
	exit 1
fi

mv "$INCOMPLETE_FILE" "$BACKUP_FILE"
echo "Success: Backup created at $BACKUP_FILE"

if ! find "$BACKUP_DIR" -maxdepth 1 -type f \
	-name 'backup_*.dump' -mtime +6 -delete; then
	echo "Error: Retention Cleanup failed" >&2
	exit 1
fi
