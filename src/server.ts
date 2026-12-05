import httpServer from "./app.js";

const port = 5762

httpServer.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
