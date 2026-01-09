import { FastifyInstance } from "fastify";
import * as controller from '../../controller/user_controller'
import { createUserSchema } from "../../schemas/user_schemas";

export async function postRouterUsers(app: FastifyInstance) {
    app.post('/login', controller.validateLoginControler)
    app.post('/signup', {schema: createUserSchema}, controller.createUserController)
}