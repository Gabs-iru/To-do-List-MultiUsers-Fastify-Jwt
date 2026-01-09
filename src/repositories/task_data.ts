import { TasksModel } from "../models/task_model";
import { UserModel } from "../models/user_model";

const usersProfile: UserModel[] = [{
    id: 1,
    name: 'user1',
    email:'user1@gmail.com',
    task: {
        task1: "Ongoing",
        task2: "Ongoing",
        task3: "Ongoing"
    }
}, {
    id: 2,
    name: 'user2',
    email:'user2@gmail.com',
    task: {
        task1: "Ongoing",
        task2: "Ongoing",
        task3: "Ongoing"
    }
}]

export const getUsers = async (): Promise<UserModel[]> => {
    return usersProfile
}

export const getUserById = async (id: number) => {
        return usersProfile.find(u => u.id === id)
}

export const findUserByName = async (name: string, id: number) => {
    return usersProfile.find(u => u.name === name && u.id === id) || null

}

export const findTaskById = async (
  id: number
) => {
  const task = usersProfile.find(t => t.id === id)
  if(!task){
    return null
  }
  return task ?? null
}

export const updateTaskUser = async (id: number, task: TasksModel) => {
    const taskIndex = usersProfile.findIndex(t => t.id === id)

    if (taskIndex === -1) return null

    usersProfile[taskIndex] = {
        ...usersProfile[taskIndex],
        ...task
    }

    return usersProfile[taskIndex]
}

export const createUser = async(userData: UserModel) =>{
    const newUser: UserModel = {
        id: usersProfile.length+1,
        name: userData.name,
        email: userData.email,
        task:{
            task1:'ongoing',
            task2:'ongoing',
            task3:'ongoing'
        }
    } 
    usersProfile.push(newUser)
    return newUser
}