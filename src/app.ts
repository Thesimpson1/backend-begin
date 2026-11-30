import express from "express";
import coursesRouter from "./routes/courses.js";

const app = express();

const jsonBodyParser = express.json();
app.use(jsonBodyParser);

app.use("/courses", coursesRouter);

export default app;
