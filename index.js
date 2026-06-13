require('dotenv').config(); 
const express = require("express")
const connectToDb = require('./connectDb')
const mongoose = require("mongoose")
const router = require('./routes/route')
const staticRouter = require('./routes/staticRoute')
const userRoute = require('./routes/users')
const URL = require('./models/urlmodel')
const path = require('path')
const cookieParser = require('cookie-parser')
const { checkForAuthentication, restrictTo } = require('./middleware/authmiddleware')

const app = express();
const PORT = 9000;

connectToDb("mongodb://localhost:27017/short-url2").then(() => {
    console.log("MongoDb is Connected ")
});

// ENGINE
app.set('view engine', 'ejs')
app.set('views', path.resolve('./views'))

// MIDDLEWARES
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

//ROUTES
app.use(checkForAuthentication);
app.use('/', staticRouter)
app.use('/url', restrictTo(["NORMAL", "ADMIN"]), router)
app.use('/user', userRoute)


app.listen(PORT, () => {
    console.log(`server is running on port: ${PORT}`);
});

