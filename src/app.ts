import fastify from "fastify";
import { getRouterUsers } from "./routes/users-Routes/getRoutes";
import { postRouterUsers } from "./routes/users-Routes/postRoutes";
import { putgetRouterTask } from "./routes/tasks-Routes/put-Routes";

export function createApp() {
    const app = fastify()

    app.register(getRouterUsers)
    app.register(postRouterUsers)
    app.register(putgetRouterTask)
    return app
}