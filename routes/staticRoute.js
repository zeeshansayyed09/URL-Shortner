const express = require("express");
const URL = require("../models/urlmodel");
const { restrictTo } = require("../middleware/authmiddleware");

const router = express.Router();

router.get('/', restrictTo(['NORMAL']), async (req, res) => {
    const allurls = await URL.find({ createdBy: req.user._id });

    return res.render("home", {
        urls: allurls,
        userName: req.user.name,
    });
});
router.get('/admin/urls', restrictTo(['ADMIN']), async (req, res) => {
    const allurls = await URL.find({});
    return res.render("home", {
        urls: allurls,
        userName: req.user.name,
    })
});

router.get('/signup', (req, res) => {
    return res.render("signup")
});

router.get('/login', (req, res) => {
    return res.render("login")
});

module.exports = router;