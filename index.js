const { Client } = require("@notionhq/client");
const { loadEnvFile } = require("node:process");

loadEnvFile("./.env");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

console.log(notion);
