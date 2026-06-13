const { response } = require('express');
const { getUser } = require('../services/auth')

//  FOR AUTHROIZATION ..........
function checkForAuthentication(req, res, next) {
    const tokenCookie = req.cookies?.token;
    req.user = null;

    if (!tokenCookie) 
        return next();



    const token = tokenCookie;
    const user = getUser(token);

    req.user = user;
    return next();
};

// CHECK FOR ROLE
function restrictTo(roles = []) {
    return function (req, res, next) {
        if (!req.user) return res.redirect("/login");

        if (!roles.includes(req.user.role)) return res.end("UnAuthorized");

        return next();
    };
};


module.exports = {
    // restrictToLoggedinUserOnly,
    // checkAuth
    checkForAuthentication,
    restrictTo
}