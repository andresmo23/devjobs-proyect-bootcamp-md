import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { json } from "node:stream/consumers";

process.loadEnvFile(); // Leer automáticamente .env y poner en el process.env todas las variables del .env

// 1. Cuando se crea un servidor hay que indicarle el puerto
const port = process.env.PORT ?? 3000;

// 2. Al crear un servidor se le pasan dos cosas indispensables, peticion (reqest) y respuesta (response)
function sendJson(res, data, statusCode) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

const users = [
  { id: 1, name: "andresmodev" },
  { id: 2, name: "andres234" },
];

const server = createServer(async (req, res) => {
  const { method, url } = req;

  const { pathname, querystring } = url.split("?");

  const searchParams = new URLSearchParams(querystring);

  if (method === "GET") {
    if (pathname === "/users") {
      const limit = Number(searchParams.get("limit")) || users.length;
      const offset = Number(searchParams.get("offset")) || 0;
      const paginatedUsers = users.slice(offset, offset + 1);

      return sendJson(res, 200, users);
    }

    if (pathname === "/health") {
      return sendJson(res, 200, { status: "ok", uptime: process.uptime() });
    }
  }

  if (method === "POST") {
    if (pathname === "/users") {
      // poder crear y agregar el nuevo usuario
      const body = await json(req);

      if (!body || !body.name) {
        return sendJson(res, 400, { error: "Name is requerid" });
      }

      const newUser = {
        id: randomUUID(),
        name: body.name,
      };

      users.push(newUser);

      return sendJson(res, 201, { message: "Usuario creado" });
    }
  }

  return sendJson(res, 404, { error: "Not Found" });
});

function sendJson(res, data, statusCode) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

// 3. El server se inicializa en el puerto creado y se le pasa una función que se ejecutará
// cuando el server se levante
server.listen(port, () => {
  console.log(`Servidor escuchando en http//localhost:${port}`);
});
