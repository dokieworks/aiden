import express from 'express'

const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.send('ola mundo')
})

app.listen(8000,()=>{
    console.log("meu servidor ta rodando na porta 8000")
})