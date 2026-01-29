import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, basename, extname } from "node:path";

let content = "";

if (process.permission.has("fs.read", "archivo.txt")) {
  content = await readFile("./archivo.txt", "utf-8");
  console.log(content);
} else {
  console.log("No tienes permiso para leer el archivo.");
}

if (process.permission.has("fs.write", "output/files/documents")) {
  // el join sirve ubica el sistema operativo que se está usando y pone en las rutas '/' ó '\'
  const outputDir = join("output", "files", "documents");
  await mkdir(outputDir, { recursive: true });

  const uppercaseContent = content.toUpperCase();
  const outpuFilePath = join(outputDir, "archivo-uppercase.txt");

  console.log("La extensión es: ", extname(outpuFilePath));
  console.log("El nombre del archivo es: ", basename(outpuFilePath));

  await writeFile(outpuFilePath, uppercaseContent);
  console.log("archivo creado con contenido en mayúsculas.");
} else {
  console.log("No tienes permiso para escribir en el directorio especificado.");
}
