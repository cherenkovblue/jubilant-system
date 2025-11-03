const express = require('express');
const postController = require('../controllers/postController');

const router = express.Router();

router
  .route('/')
  .get(postController.listPosts)
  .post(postController.createPost);

router
  .route('/:slug')
  .get(postController.getPost)
  .put(postController.updatePost)
  .delete(postController.deletePost);

module.exports = router;
