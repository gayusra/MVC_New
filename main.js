const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const authRouter = require('./routes/authRoutes')
const path = require('path')
const app = express()

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,'public')))

app.use(session({
    secret: "secretkey123",
    resave: false,
    saveUninitialized: false
}));



mongoose.connect('mongodb://127.0.0.1:27017/mvcAuth')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

//set view engine
app.set('view engine','ejs')

//routes
app.use('/',authRouter)

//dashboard route
const authController = require('./controllers/authController')
app.get('/dashboard',authController.dashboard)




app.listen(3500,()=>{
    console.log('server is running on the port 3500')
})