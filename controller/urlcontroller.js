const { model } = require('mongoose');
const URL = require('../models/urlmodel')
const { nanoid } = require('nanoid')


const urlShortnerHandler = async function handler(req, res) {
    const body = req.body
    if (!body || !body.url) {
        return res.status(400).json({
            message: "Url required!"
        });

    }
    const nanoId = nanoid(9)

    await URL.create({
        shortid: nanoId,
        redirectUrl: body.url,
        viewClickedHistory: [],
        createdBy: req.user._id,
    })

    res.render("home", {
        id: nanoId,
    });
};

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortid: shortId });

    if (!result) {
        return res.status(404).json({ message: "URL not found" });
    }

    return res.json({
        totalClicks: result.viewClickedHistory.length,
        analytics: result.viewClickedHistory,
    });
}


module.exports = { urlShortnerHandler, handleGetAnalytics } 