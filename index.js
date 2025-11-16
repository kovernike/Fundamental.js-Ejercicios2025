import http, { request } from "node:http";

const notes = [
  { id: 1, content: "Hacer la cama" },
  { id: 2, content: "Lavar los platos" },
  { id: 3, content: "Estudiar JavaScript" },
  { id: 4, content: "Hacer las compras" },
  { id: 5, content: "Limpiar mi habitación" },
  { id: 6, content: "Almorzar a tiempo" },
];

const getIdFromUrl = (url) => {
  const [, notes, id] = url.split("/");

  if (notes !== "notes") {
    return;
  }
  return id;
};

const setResponse = (response, { status, header, body }) => {
  response.writeHead(status, header);
  response.end(body);
};

const requestListener = (req, response) => {
  if (req.url === "/") {
    setResponse(response, {
      status: 200,
      header: { "Content-Type": "text/plain" },
      body: " Bienvenido a Notas ",
    });
    return;
    // response.writeHead(200, { "Content-Type": "text/plain" });
    // response.end(" Bienvenido a Notas ");
  }

  if (req.url === "/notes") {
    setResponse(response, {
      status: 200,
      header: { "Content-Type": "application/json" },
      body: JSON.stringify(notes),
    });
    return;
    // response.writeHead(200, { "Content-Type": "application/json" });
    // response.end(JSON.stringify(notes));
  }

  const noteId = getIdFromUrl(req.url);

  if (noteId) {
    const note = notes.find((n) => n.id === Number(noteId));

    if (!note) {
      setResponse(response, {
        status: 404,
        header: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Not found" }),
      });
      return;
      // response.writeHead(404, { "Content-Type": "application/json" });
      // response.end(JSON.stringify({ error: "Not found" }));
    }
    setResponse(response, {
      status: 200,
      header: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    return;

    // response.writeHead(200, { "Content-Type": "application/json" });
    // response.end(JSON.stringify(note));
  }
};
const server = http.createServer(requestListener);
server.listen(5500);
