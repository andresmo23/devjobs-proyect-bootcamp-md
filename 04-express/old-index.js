import express from "express";
// importar de esta forma por ahora esta bien, porque no son muchos los datos que maneja el json
import jobs from "./jobs.json" with { type: "json" };
import { DEFAULT } from "./config.js";

// declarar el puerto obteniendo de la variable de entorno
// si no está creada asignar 1234
const PORT = process.env.PORT ?? DEFAULT.PORT;
const app = express();

// middlewares: funciones que se ejecutan en medio de rutas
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

  return response.json(filteredJobs);
});

// ruta con un parametro dinámico
app.get("/jobs/:id", (req, res) => {
  const { id } = req.params;
  return res.json({
    job: { id, title: `Job with id ${id}` },
  });
});

// agregar un recurso
app.post("/jobs", (req, res) => {
  // TODO: delegate to agent
});

// reemplazar un recurso completo
app.put("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// actualizar un recurso parcialmente
app.patch("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// eliminar un recurso
app.delete("/jobs/:id", (req, res) => {
  // TODO: delegate to agent
});

// ruta opcional
app.get("/a{b}cd", (req, res) => {
  return res.send("abcd o acd");
});

// comodín -> se le puede poner lo que sea, es ideal para rutas largas que no se sabe como terminaran
app.get("/file/*filename", (req, res) => {
  return res.send("file/*");
});

// iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor levantado en puerto http://localhost:${PORT}`);
});
