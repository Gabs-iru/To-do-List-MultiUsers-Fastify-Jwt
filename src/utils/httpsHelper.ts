import { HttpResponse } from "../models/http_response_model"

export const ok = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 200,
        body: data
    }
}

export const created = async (): Promise<HttpResponse> => {
    return {
        statusCode: 201,
        body: null
    }
}


export const nonAuthorized = async (): Promise<HttpResponse> => {
    return {
        statusCode: 203,
        body: null
    }
}



export const noContent = async (): Promise<HttpResponse> => {
    return {
        statusCode: 204,
        body: null
    }
}

export const notFound = async (): Promise<HttpResponse> => {
    return {
        statusCode: 404,
        body: { message: 'Content not Found!' }
    }
}


export const internalServerError = async (): Promise<HttpResponse> => {
    return {
        statusCode: 500,
        body: { message: 'Internal Server Error!' }
    }
}