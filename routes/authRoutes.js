const express = require('express');
const router = express.Router();
const mongoose =require('mongoose')
const User = require('../models/User');
const passport = require('passport');


//signup routes
//farmerSignup
router.get('/farmerSignup',(req,res)=>{
    res.render('farmerReg')
});
router.post('/farmerSignup',async(req,res)=>{
    try {
        console.log(req.body)
        const user = User(req.body)
        let existingUser = await User.findOne({email:req.body.email})
        if(existingUser){
            return res.status(400).send('existing user')
        }else{
            await User.register(user,req.body.password,(err)=>{
                if(err){
                    throw err
                }
                res.redirect('/login')
            })
        }
    } catch (error) {
        res.status(400).send('couldnt signup')
    }
})
//salesRep Signup
router.get('/repSignup',(req,res)=>{
    res.render('salesrepReg')
});
router.post('/repSignup',async(req,res)=>{
    try {
        console.log(req.body)
        const user = User(req.body)
        let existingUser = await User.findOne({email:req.body.email})
        if(existingUser){
            return res.status(400).send('existing user')
        }else{
            await User.register(user,req.body.password,(err)=>{
                if(err){
                    throw err
                }
                res.redirect('/login')
            })
        }
    } catch (error) {
        res.status(400).send('couldnt signup')
    }
})

//manager Signup
router.get('/managerSignup',(req,res)=>{
    res.render('managerReg')
});
router.post('/managerSignup',async(req,res)=>{
    try {
        console.log(req.body)
        const user = User(req.body)
        let existingUser = await User.findOne({email:req.body.email})
        if(existingUser){
            return res.status(400).send('existing user')
        }else{
            await User.register(user,req.body.password,(err)=>{
                if(err){
                    throw err
                }
                res.redirect('/login')
            })
        }
    } catch (error) {
        res.status(400).send('couldnt signup')
    }
})

//login route
router.get('/login',(req,res)=>{
    res.render('login')
})
router.post('/login',passport.authenticate('local',{failureRedirect:'/login'}),(req,res)=>{
    req.session.user=req.user;
    if(req.user.role==='farmer'){
        res.redirect('/farmerDashboard')
    }else if(req.user.role==='salesRep'){
        res.redirect('/repDashboard')
    }else if (req.user.role==='manager') {
        res.redirect('/managerDashboard')
    }
})
router.get('/logout',(req,res)=>{
    if(req.session){
        req.session.destroy((error)=>{
            if(error){
                req.status(400).send('error logging out')
            }
            res.redirect('/');
        })
    }
})
module.exports=router;