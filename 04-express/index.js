import express from "express";
import cors from "cors";
// importar de esta forma por ahora esta bien, porque no son muchos los datos que maneja el json
import jobs from "./jobs.json" with { type: "json" };
import { DEFAULT } from "./config.js";

const PORT = process.env.PORT ?? DEFAULT.PORT;
const app = express();

const ACCEPTED_ORIGINS = ["http://localhost:3000", "http://midu.dev", "http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (ACCEPTED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origen no permitido"));
    },
  }),
);

// middleware para parsear el body
app.use(express.json());

// middlewares de logueo
app.use((request, response, next) => {
  const timeString = new Date().toLocaleTimeString();
  console.log(`[${timeString}] ${request.method}  ${request.url}`);
  next();
});

// rutas creadas
app.get("/", (request, response) => {
  return response.send("<h1>Hello Word</h1>");
});

app.get("/health", (request, response) => {
  return response.json({
    status: "ok",
    uptime: process.uptime(),
  });
});

// CRUD

// obtener recursos (READ)
app.get("/jobs", (request, response) => {
  // import dinámico -> sirve para solo hacer la importación cuando es necesario
  // se usa más cuando los datos son mucho más grandes y solo queremos llamar esos datos en un momento
  // específico y no recien levantado el servidor o la app
  // const {default: jobs} = await import('./jobs.json', {with: {type:'json'}})

  const {
    limit = DEFAULT.LIMIT_PAGINATION,
    technology,
    offset = DEFAULT.LIMIT_OFFSET,
    text,
    level,
    title,
  } = request.query;
  // los datos que se obtienen de los queryparhams siempre son strings

  // filtrado momentaneo (esto porque hay mejores maneras de hacerlo)
  let filteredJobs = jobs;

  if (text) {
    const searchTerm = text.toLowerCase();
    filteredJobs = filteredJobs.filter(
      (job) =>
        job.titulo.toLowerCase().includes(searchTerm) ||
        job.descripcion.toLowerCase().includes(searchTerm),
    );
  }

  // paginación
  const limitNumber = Number(limit);
  const offsetNumber = Number(offset);
  const paginatedJobs = filteredJobs.slice(offsetNumber, offsetNumber + limitNumber);

  return response.json({
    data: paginatedJobs,
    total: filteredJobs.length,
    limit: limitNumber,
    offset: offsetNumber,
  });
});

// obtener un solo recurso y ruta con un parametro dinámico
app.get("/jobs/:id", (req, res) => {
  const { id } = req.params;
  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return res.status(404).json({ error: "Job Not Found" });
  }

  return res.json(job);
});

// agregar un recurso (CREATE)
app.post("/jobs", (req, res) => {
  const { titulo, empresa, ubicacion, descripcion, data } = req.body;

  const newJob = {
    id: crypto.randomUUID(),
    titulo,
    empresa,
    ubicacion,
    descripcion,
    data,
  };

  jobs.push(newJob); // ESTO SE HARÁ EN UNA BASE DE DATOS CON UN INSERT

  return res.status(201).json(newJob);
});

// reemplazar un recurso completo
app.put("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// actualizar un recurso parcialmente
app.patch("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// eliminar un recurso (DELETE)
app.delete("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor levantado en puerto http://localhost:${PORT}`);
});
