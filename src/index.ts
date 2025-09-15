import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  .use(cors())
  .get("/", () => "Hello Elysia")
  .listen(3000);

console.log(
  `Server is running at http://${app.server?.hostname}:${app.server?.port}
OpenAPI docs at http://${app.server?.hostname}:${app.server?.port}/openapi`
);
