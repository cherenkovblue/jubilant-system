const express = require('express');
const postController = require('../controllers/postController');
const { ensureAuthenticated } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(postController.listPosts)
  .post(ensureAuthenticated, postController.createPost);

router
  .route('/:slug')
  .get(postController.getPost)
  .put(ensureAuthenticated, postController.updatePost)
  .delete(ensureAuthenticated, postController.deletePost);

module.exports = router;
