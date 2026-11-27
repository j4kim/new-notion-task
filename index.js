import { Client } from "@notionhq/client";
import { loadEnvFile } from "node:process";

loadEnvFile("./.env");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

console.log(notion);
