#!/bin/sh
set -e

case "$APP_MODE" in
  migrate)
    echo "▶ Running migrations..."
    node dist/database/migrate.js
    echo "▶ Running seed..."
    node dist/database/seeds/run-seed.js
    ;;
  *)
    echo "▶ Starting application..."
    exec node dist/main
    ;;
esac
