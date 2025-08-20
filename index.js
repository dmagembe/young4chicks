const express =require('express');
const path = require('path');
const mongoole = require('mongoose');
const passport =require('passport');
const expressSession = require('express-session')({
    secret:'frello',
    resave:false,
    saveUninitialized:false
})
require('dotenv').config()




const User =require('./models/User')
const authRoutes = require('./routes/authRoutes')
const indexRoutes =require('./routes/indexRoutes');
const farmerRoutes= require('./routes/farmerRoutes')
const managerRoutes= require('./routes/managerRoutes')
const repRoutes =require('./routes/repRoutes')
const { default: mongoose } = require('mongoose');
const { error } = require('console');


const app = express();
const port= 3004;



mongoose.connect(process.env.DATABASE)
mongoose.connection
.once('on',()=>{
    console.log('mongoose connection open')
})
.on('error',(error)=>{
    console.error(error.message)
})
app.use(express.urlencoded({extended:false}))
app.use(express.static(path.join(__dirname,'public')))
app.set('view engine','pug')
app.set('views',path.join(__dirname,'views'));
app.use(expressSession);
app.use(passport.initialize());
app.use(passport.session());
passport.use(User.createStrategy())
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())

app.use('/',authRoutes)
app.use('/',indexRoutes)
app.use('/',farmerRoutes)
app.use('/',repRoutes)
app.use('/',managerRoutes)


app.use((req,res)=>{
    res.status(404).send('non existing route')
});
app.listen(port,()=>{
    console.log('Server Running on port'+port)
})
