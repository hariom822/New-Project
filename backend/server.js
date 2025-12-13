const express = require('express')
const mongoose = require('mongoose')
const url = 'mongodb://localhost:27017/reactO'
const cors=require('cors')
const app = express()

const port = 8080
app.use(cors())

    app.use(express.json());
    mongoose.connect(url)
    .then(() => { console.log("connection is successful") })
    .catch((err) => { console.log("database is not connecting", err )})


const userRouter = require('./Router/userrouter')
app.use('/users', userRouter)

const studentRouter = require('./Router/studentrouter')
app.use('/students', studentRouter)

const employeeRouter = require('./Router/employeerouter')
app.use('/employees', employeeRouter)
app.listen(port, () => {
    console.log(`server is running yas on ${port}`)
})
