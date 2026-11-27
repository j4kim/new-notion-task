import { Client } from "@notionhq/client";
import { loadEnvFile } from "node:process";

loadEnvFile("./.env");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const response = await notion.pages.create({
  parent: {
    data_source_id: process.env.DATA_SOURCE_ID,
  },
  properties: {
    "Task name": {
      title: [{ text: { content: "Test from API" } }],
    },
  },
});

console.log(JSON.stringify(response, null, 4));
