const express= require('express');
const router = express.Router();
const User=require('../models/User')
const chickRequest=require('../models/chickRequest')
const {ensureAuthenticated,ensureRep} = require('../middleware/authMiddleware')


router.get('/repDashboard',ensureAuthenticated,ensureRep,async(req,res)=>{
    try {
        const rep = await User.findOne({email:req.session.user.email})
        const users = await User.find().sort({$natural:-1})
        const requests = await chickRequest.find().sort({$natural:-1})
    res.render('repDashboard',{users,requests,rep})
    } catch (error) {
        console.error(error)
    }
})
router.post('/take/:requestId',ensureAuthenticated,ensureRep, async (req, res) => {
  try {
    const requestId = req.params.requestId;
    const updatedRequest = await chickRequest.findByIdAndUpdate(requestId, { Rstatus: 'Taken' });
    console.log(updatedRequest);
    res.redirect('/repDashboard'); 
  } catch (error) {
    console.error(error);
    res.status(500).send('Error approving request');
  }
})
router.post('/updateRepProfile', async (req, res) => {
  try {
    const managerId = req.user._id; 
    const updatedRep = await User.findByIdAndUpdate(managerId, {
      fullName: req.body.fullName,
      email: req.body.email,
      contact: req.body.contact,
    }, { new: true });
    res.redirect('/repDashboard');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating manager profile');
  }
});
router.get('/chickRequests',ensureAuthenticated,ensureRep,async(req,res)=>{
    try {
        req.session.user=req.user;
         const rep = await User.findOne({email:req.session.user.email})
        const users = await User.find().sort({$natural:-1})
        const requests = await chickRequest.find().sort({$natural:-1})
      
        res.render('repDashBoard',{users,requests,rep})
    } catch (error) {
        
    }
})
router.post('/chickRequests',async(req,res)=>{
    try {
        console.log(req.body)
        const newRequest=new chickRequest(req.body)
        let existingRequest=await chickRequest.findOne({email:req.body.email})
        if(existingRequest){
            res.send('u can make one request every 4months')
        }
        await newRequest.save()
        res.redirect('repDashboard')
    } catch (error) {
        console.error(error.message)
    }
})




module.exports=router;