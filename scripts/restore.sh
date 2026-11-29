#!/bin/sh

set -eu

if [ "$#" -ne 1 ]; then
    echo "Error: Provide a backup filename" >&2
    exit 1
fi

if [ "$1" != "$(basename "$1")" ]; then
    echo "Error: Invalid filename" >&2
    exit 1
fi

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