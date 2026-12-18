require("dotenv").config()
const express = require('express')
const ejs = require('ejs')
const path = require('path')
const DbConnection = require('./src/config/dbcon')




const app = express()

//db connection
DbConnection()

//view engine
app.set('view engine', 'ejs')
app.set('views', 'views')

//define bodyparser
app.use(express.json())

//static folder
app.use(express.static('public'))
app.use(express.static(path.join(__dirname, 'public')))

//define route
const studentRoute = require('./src/router/student.route')
app.use('/api',studentRoute)


const Port = process.env.PORT


app.listen(Port, () => {
    console.log(`server is running on port ${Port}`)
})