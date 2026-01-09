import { FastifyReply } from "fastify";
import * as tasksServices from '../services/tasks_services'


export async function updateTasksController(req:any, rep:FastifyReply) {
    const id = req.user.id
    const bodyData = req.body

    const taskAtt = await tasksServices.updateTasksService(id, bodyData)
    
    rep.status(200).send(taskAtt)
}