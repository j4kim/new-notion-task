import { Client } from "@notionhq/client";
import { loadEnvFile } from "node:process";
import express from "express";

loadEnvFile("./.env");

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

async function createTask(task_name, task_body) {
  return await notion.pages.create({
    parent: {
      data_source_id: process.env.DATA_SOURCE_ID,
    },
    properties: {
      "Task name": {
        title: [{ text: { content: task_name } }],
      },
    },
    markdown: task_body,
  });
}

const app = express();

app.use(express.static("public"));
app.use(express.json());

const port = process.env.PORT || 3000;

app.post("/api/task", async (req, res) => {
  const secret = req.header("x-secret");
  if (secret !== process.env.SECRET) {
    res.status(401).json({ error: "Mauvais secret" }).end();
  }
  const { task_name, task_body } = req.body;
  const task = await createTask(task_name, task_body);
  res.json({ task });
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
