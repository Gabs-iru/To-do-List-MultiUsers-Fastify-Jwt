export const createUserSchema = {
  body: {
    type: 'object',
    required: ['name', 'email'],
    properties: {
      userName: { type: 'string', minLength: 3 },
      email: { type: 'string', format: 'email' }
    }
  }
}

export const deleteUserSchema = {
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'string', pattern: '^[0-9]+$' }
    }
  }
}