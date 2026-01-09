import { TasksModel } from "../models/task_model"
import * as httpResponse from '../utils/httpsHelper'
import * as usersRepository from '../repositories/task_data'

export async function updateTasksService(id: number, task: TasksModel) {
    const data = await usersRepository.findTaskById(id)

    if (data) {
        return await usersRepository.updateTaskUser(id, task)
    }
    return data
}