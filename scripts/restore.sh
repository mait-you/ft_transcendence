#!/bin/sh

set -eu

if [ "$#" -ne 1 ]; then
    echo "Error: Provide a backup filename" >&2
    exit 1
fi

case "$1" in
    backup_*.dump) ;;
    *) echo "Error: Invalid filename" >&2; exit 1 ;;
esac

case "$1" in
    */*|*..*) echo "Error: Invalid path" >&2; exit 1 ;;
esac

BACKUP_FILE="/backups/$1"

if [ ! -f "$BACKUP_FILE" ] ||
   ! pg_restore --list "$BACKUP_FILE" > /dev/null; then
    echo "Error: Invalid backup" >&2
    exit 1
fi

createdb -w -T template0 recovery_test

pg_restore -w \
    --no-owner --no-acl --single-transaction \
    -d recovery_test "$BACKUP_FILE"

echo "Success: Database restored into recovery_test"