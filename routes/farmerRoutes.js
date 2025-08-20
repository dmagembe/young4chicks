const express = require('express');
const router = express.Router();
const chickRequest=require('../models/chickRequest')
const User = require('../models/User')
const {ensureAuthenticated,ensureFarmer} = require('../middleware/authMiddleware')

//dashboard
router.get('/farmerDashboard',ensureAuthenticated,ensureFarmer,async(req,res)=>{
    try {
        req.session.user=req.user;
        const user= await User.findOne({email:req.user.email})
        const request =await chickRequest.findOne({email:req.user.email})
        res.render('farmerDashBoard',{user,request})
    } catch (error) {
        
    }
})
router.get('/chickRequest',ensureAuthenticated,ensureFarmer,async(req,res)=>{
    try {
        req.session.user=req.user;
        const user= await User.findOne({email:req.user.email})
        const request =await chickRequest.findOne({email:req.user.email})
        res.render('farmerDashBoard',{user,request})
    } catch (error) {
        
    }
})
router.post('/chickRequest',async(req,res)=>{
    try {
        console.log(req.body)
        const newRequest=new chickRequest(req.body)
        let existingRequest=await chickRequest.findOne({email:req.body.email})
        if(existingRequest){
            res.send('u can make one request every 4months')
        }
        await newRequest.save()
    } catch (error) {
        console.error(error.message)
    }
})
router.post('/updateFarmerProfile', async (req, res) => {
  try {
    const managerId = req.user._id; 
    const updatedManager = await User.findByIdAndUpdate(managerId, {
      fullName: req.body.fullName,
      email: req.body.email,
      contact: req.body.contact,
    }, { new: true });
    res.redirect('/farmerDashboard');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating manager profile');
  }
});


//picking data from db
// router.get('/monitorRequest',async(req,res)=>{
//     try {
//         const request =await chickRequest.findOne({email:req.session.user.email})
//         res.render('farmerDashBoard',{request})
        
//     } catch (error) {
//         res.status(404).send('un able to find data in the db')
        
//     }
// })
module.exports=router;