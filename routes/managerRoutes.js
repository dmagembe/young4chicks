const express = require('express');
const router = express.Router();
const chickStock = require('../models/chickStock')
const chickRequest = require('../models/chickRequest')
const {ensureAuthenticated,ensureManager} = require('../middleware/authMiddleware')
const User = require('../models/User')

//dashboard
router.get('/managerDashboard',ensureAuthenticated,ensureManager, async (req, res) => {
    try {

         const manager =await User.findOne({email:req.session.user.email})
        const stocks = await chickStock.find().sort({ $natural: -1 })
        const users = await User.find().sort({ $natural: -1 })
        const requests = await chickRequest.find().sort({ $natural: -1 })
        let totalIncome = 0;
        requests.forEach(request => {
            if (request.Rstatus === "Taken") {
                totalIncome += request.totalPrice;
            }
        })

            res.render('managerDashboard', { requests, users, stocks, totalIncome,manager })
        } catch (error) {
            console.error(error)
        }
    })
router.get('/chickStock', ensureAuthenticated,ensureManager,(req, res) => {
    res.render('managerDashboard')
})
router.post('/chickStock', async (req, res) => {
    try {
        console.log(req.body)
        const newStock = new chickStock(req.body)
        await newStock.save()
        res.redirect('managerDashboard')
    } catch (error) {
        console.error(error)
    }
})
router.post('/approve/:requestId',ensureAuthenticated,ensureManager, async (req, res) => {
  try {
    const requestId = req.params.requestId;
    const updatedRequest = await chickRequest.findByIdAndUpdate(requestId, { Rstatus: 'Approved' });
    console.log(updatedRequest);
    res.redirect('/managerDashboard'); 
  } catch (error) {
    console.error(error);
    res.status(500).send('Error approving request');
  }
})
router.post('/updateManagerProfile', async (req, res) => {
  try {
    const managerId = req.user._id; 
    const updatedManager = await User.findByIdAndUpdate(managerId, {
      fullName: req.body.fullName,
      email: req.body.email,
      contact: req.body.contact,
    }, { new: true });
    res.redirect('/managerDashboard');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating manager profile');
  }
});







// router.get('/requests',async(req,res)=>{
//     try {
//         const requests = await chickRequest.find().sort({$natural:-1})
//         res.render('managerDashboard',{requests})
//     } catch (error) {
//         console.error(error)
//     }
// })
module.exports = router;