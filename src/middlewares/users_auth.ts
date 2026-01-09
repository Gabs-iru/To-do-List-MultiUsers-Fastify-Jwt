import jwt from "jsonwebtoken";
import { UserModel } from "../models/user_model";
import * as httpResponse from '../utils/httpsHelper'
import { FastifyReply } from "fastify";

const secret = process.env.SECRET_KEY as string

export async function createToken(user: UserModel) {
    if (!secret) {
        throw new Error('secret não definida')
    }

    return jwt.sign({ id: user.id, name: user.name }, secret, { expiresIn: '1h' })
}

export async function AuthUsers(req: any, rep: FastifyReply) {
    const token = req.headers.authorization
    let response = null
    if (!token) {
        response = await httpResponse.nonAuthorized()
    }

    const decoded = jwt.verify(token, secret)
    if (!decoded) {
        response = await httpResponse.nonAuthorized()
    } else req.user = decoded

}


