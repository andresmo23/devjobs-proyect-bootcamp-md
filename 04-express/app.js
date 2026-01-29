import express from "express";
import { corsMiddlewares } from "./middlewares/cors.js";
import { DEFAULT } from "./config.js";
import { jobsRouter } from "./routes/jobs.js";

const PORT = process.env.PORT ?? DEFAULT.PORT;
const app = express();

app.use(corsMiddlewares());
app.use(express.json());

app.use("/jobs", jobsRouter);

// iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor levantado en puerto http://localhost:${PORT}`);
});
