import { FastifyReply, FastifyRequest } from "fastify";
import * as services from '../services/users_services'
import { createToken } from "../middlewares/users_auth";
import { UserModel } from "../models/user_model";


export async function getUsersController(req: FastifyRequest, rep: FastifyReply) {
  const httpsResponse = await services.getUsers()

  rep.status(httpsResponse.statusCode).send(httpsResponse.body)
}

export async function getMeController(req: any, rep: FastifyReply) {
  const authUserId = req.user.id
  const user = await services.getMeService(authUserId)

  rep.status(user.statusCode).send(user.body)
}


export async function getUserByIdController(
  req: any,
  rep: FastifyReply
) {
  const requestedId = Number(req.params.id)
  const authUserId = req.user.id

  const user = await services.getUserByIdService(authUserId, requestedId)

  if (!user) {
    return rep.status(403).send([])
  }

  return rep.send(user)
}

export async function validateLoginControler(req: FastifyRequest<{ Body: UserModel }>, rep: FastifyReply) {
  const user = await services.validateUserService(req.body.name, req.body.id)
  if (!user) {
    return rep.status(401).send({ message: 'Usuário inválido' })
  }
  const token = await createToken(user)

  rep.status(200).send({ token })
}

export async function createUserController(req: any, rep: FastifyReply) {
  const newUser: UserModel = req.body

  const postUser = await services.createUserService(newUser)
  rep.status(200).send(postUser)
}