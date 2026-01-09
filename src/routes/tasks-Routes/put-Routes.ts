import { FastifyInstance } from "fastify";
import * as taskController from '../../controller/tasks_controller'
import { AuthUsers } from "../../middlewares/users_auth";


export async function putgetRouterTask(app: FastifyInstance) {
    app.put('/task/user',{preHandler:AuthUsers}, taskController.updateTasksController)
}