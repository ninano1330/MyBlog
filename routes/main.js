const express = require("express");
const router = express.Router();
const mainLayout = '../views/layouts/main.ejs';
const Post = require('../models/Post');
const asyncHandler = require('express-async-handler');

router.get(["/", "/home"], asyncHandler(async(req, res) => {
    console.log('hi');

    const locals = {
        title: "Home"
    };

    const data = await Post.find();

    // res.send("Hello World");
    res.render('index', { layout:mainLayout, locals, data});
}));

router.get("/about", (req, res) => {
    const locals = {
        title: "About"
    };
    res.render('about', { layout:mainLayout, locals});
});

router.get('/post/:id', asyncHandler(async(req, res) => {
    const data = await Post.findOne({_id: req.params.id });
    res.render('post', { layout:mainLayout, data});
}));

module.exports = router;

// Post.insertMany([
//     {title:'제목1', body:'내용1'},
//     {title:'제목2', body:'내용2'},
//     {title:'제목3', body:'내용3'}
// ]);