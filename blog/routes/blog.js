const express = require('express');
const router = express.Router();

// import controllers
const { dummyLink, LikePost,unlikePost } = require('../controllers/LikeController');
const { createComment } = require('../controllers/commentController');
const { createPost, getAllPosts } = require('../controllers/PostController');

// mapping routes
router.get('/dummyroute', dummyLink);
router.post('/comments/create', createComment);
router.post('/posts/create', createPost);
router.get('/posts', getAllPosts);
router.post('/Likes/Like', LikePost); // lowercase "likes" for consistency
router.post('/Likes/unlike', unlikePost); // lowercase "likes" for consistency
// ✅ export router
module.exports = router;
