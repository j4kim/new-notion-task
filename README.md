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

## Deploy

    npx @tailwindcss/cli -i ./public/input.css -o ./public/output.css
    pm2 start index.js --name nnt
    # or
    pm2 restart nnt

Nginx config example:

```
server {
    listen 80;
    listen [::]:80;

  server_name example.com;

    location / {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```
