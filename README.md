# New Notion Task

Simple PWA to create tasks in a Notion database

## Setup

    npm install
    cp .env.example .env

Paste notion api token in .env

Fill `NOTION_TOKEN`, `DATA_SOURCE_ID`, `SECRET` in `.env`.

## Dev

    node --watch index.js
    npx @tailwindcss/cli -i ./public/input.css -o ./public/output.css --watch
