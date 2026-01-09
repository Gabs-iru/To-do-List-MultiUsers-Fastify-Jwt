import { FastifyInstance } from "fastify";
import * as controller from '../../controller/user_controller'
import { AuthUsers } from "../../middlewares/users_auth";

export async function getRouterUsers(app: FastifyInstance) {


    app.get("/list/users", controller.getUsersController)
    app.get("/me", { preHandler: AuthUsers }, controller.getMeController)
    app.get("/list/users/:id",{preHandler:AuthUsers}, controller.getUserByIdController)

}