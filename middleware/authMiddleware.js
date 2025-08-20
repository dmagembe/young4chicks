//ensure user is logged in
exports.ensureAuthenticated=(req,res,next)=>{
    if(req.session.user){
        return next();
    }
    res.redirect('/login')
}

//ensure user is a farmer
exports.ensureFarmer=(req,res,next)=>{
    if(req.session.user &&req.session.user.role==='farmer'){
return next();
    }
    res.redirect('/')
}

//ensure user is a Salesrep
exports.ensureRep=(req,res,next)=>{
    if(req.session.user &&req.session.user.role==='salesRep'){
return next();
    }
    res.redirect('/')
}

//ensure user is a Manager
exports.ensureManager=(req,res,next)=>{
    if(req.session.user &&req.session.user.role==='manager'){
return next();
    }
    res.redirect('/')
}
