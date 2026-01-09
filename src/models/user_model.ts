export interface UserModel {
    id: number,
    name: string,
    email?:string,
    task: {
        task1: string,
        task2: string,
        task3: string
    }
}
