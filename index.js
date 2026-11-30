import { Client } from "@notionhq/client";
import express from "express";
import config from "./config.js";

const notion = new Client({
  auth: config.notionToken,
});

class DataSource {
  constructor(dsIndex) {
    this.dsConfig = config.dataSources[dsIndex];
  }

  async createTask(task_name, task_body) {
    return await notion.pages.create({
      parent: {
        data_source_id: this.dsConfig.id,
      },
      properties: {
        [this.dsConfig.nameKey]: {
          title: [{ text: { content: task_name } }],
        },
      },
      markdown: task_body,
    });
  }
}

const app = express();

app.use(express.static("public"));
app.use(express.json());

app.post("/api/task", async (req, res) => {
  const secret = req.header("x-secret");
  if (secret !== config.secret) {
    res.status(401).json({ error: "Mauvais secret" }).end();
  }
  const { task_name, task_body, ds_index } = req.body;
  const ds = new DataSource(ds_index);
  const task = await ds.createTask(task_name, task_body);
  res.json({ task });
});

app.get("/api/data-sources", (req, res) => {
  res.json(config.dataSources.map((ds) => ds.label));
});

const port = config.port || 3000;

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
