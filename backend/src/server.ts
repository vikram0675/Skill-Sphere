import express from "express";
import cors from "cors";
import driver from "./db/driver";
import { env } from "./config/env";

import skillRoutes from "./routes/skillRoutes";
import jobRoutes from "./routes/jobRoutes";
import companyRoutes from "./routes/companyRoutes";
import recommendationRoutes from "./routes/recommendationRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/skills", skillRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api", recommendationRoutes);

app.get("/", (_req, res) => {
  res.json({
    application: "CareerGraph API",
    status: "Running",
  });
});

app.get("/health", async (_req, res) => {
  try {
    const session = driver.session();

    await session.run("RETURN 'CognoDB Connected' AS message");

    await session.close();

    res.json({
      success: true,
      message: "CognoDB Connected",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database Connection Failed",
    });
  }
});

app.listen(env.port, () => {
  console.log(`Server running on http://localhost:${env.port}`);
});

app.listen(env.port, async () => {
  console.log(`Server running on http://localhost:${env.port}`);

  const session = driver.session();

  const result = await session.run(`
    MATCH (n)
    UNWIND labels(n) AS label
    RETURN label, count(*) AS total
  `);

  console.log(result.records.map(r => ({
    label: r.get("label"),
    total: r.get("total")
  })));

  await session.close();
});