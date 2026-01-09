import { UserModel } from '../models/user_model'
import * as usersRepository from '../repositories/task_data'
import * as httpResponse from '../utils/httpsHelper'



export const getUsers = async () => {
    const users = await usersRepository.getUsers()
    let response = null
    if (users) {
        response = await httpResponse.ok(users)
    } else response = await httpResponse.noContent()

    return response
}


export const getUserByIdService = async (
  authUserId: number,
  requestedId: number
) => {

    const user = await usersRepository.getUserById(requestedId)

  if (!user) {
    return null
  }

 if (authUserId !== requestedId) {
    return {
      id: user.id,
      name: user.name,
      task: []
    }
  }
  
 
  return user
}

export async function getMeService(id:number) {
    const user = await usersRepository.getUserById(id)
    let response = null
    if(!user){
        response = await httpResponse.nonAuthorized()
    }else response = await httpResponse.ok(user)

    return response
}

export async function validateUserService(name: string, id: number) {
    const user = await usersRepository.findUserByName(name, id)
    if(!user){
        throw new Error('User not found!')
    }
    return user
}

export async function createUserService(userData: UserModel) {
  const user = await usersRepository.createUser(userData)

  if(!userData.name || !userData.email){
    throw new Error('Invalid user!')
  }else return user

  
}