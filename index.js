import { Client } from "@notionhq/client";
import { loadEnvFile } from "node:process";
import express from "express";

loadEnvFile("./.env");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

async function createTask(text) {
  return await notion.pages.create({
    parent: {
      data_source_id: process.env.DATA_SOURCE_ID,
    },
    properties: {
      "Task name": {
        title: [{ text: { content: text } }],
      },
    },
  });
}

const app = express();
app.use(express.static("public"));

const port = process.env.PORT || 3000;

app.post("/", (req, res) => {
  res.redirect("/?message=ok");
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
