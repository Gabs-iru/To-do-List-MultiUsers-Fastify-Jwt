import { createApp } from "./app";


const port = Number(process.env.PORT) || 3333
const app = createApp()

app.listen({port}, () =>{
    console.log(`O servidor inicio na porta: ${port}`)
})