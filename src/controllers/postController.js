const Post = require('../models/Post');
const { createSlug } = require('../utils/slug');

async function createPost(req, res, next) {
  try {
    const { title, body, author, tags, publishedAt } = req.body;

    if (!title || !body || !author) {
      return res.status(400).json({ message: 'title, body and author are required' });
    }

    const slug = createSlug(title);
    const existing = await Post.findOne({ slug });

    if (existing) {
      return res.status(409).json({ message: 'A post with this title already exists' });
    }

    const post = await Post.create({
      title,
      slug,
      body,
      author,
      tags,
      publishedAt
    });

    return res.status(201).json(post);
  } catch (error) {
    return next(error);
  }
}

async function listPosts(req, res, next) {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    return res.json(posts);
  } catch (error) {
    return next(error);
  }
}

async function getPost(req, res, next) {
  try {
    const { slug } = req.params;
    const post = await Post.findOne({ slug });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.json(post);
  } catch (error) {
    return next(error);
  }
}

async function updatePost(req, res, next) {
  try {
    const { slug } = req.params;
    const updates = { ...req.body };

    if (updates.title) {
      updates.slug = createSlug(updates.title);
      const duplicate = await Post.findOne({ slug: updates.slug });

      if (duplicate && duplicate.slug !== slug) {
        return res.status(409).json({ message: 'A post with this title already exists' });
      }
    }

    const post = await Post.findOneAndUpdate({ slug }, updates, {
      new: true,
      runValidators: true
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.json(post);
  } catch (error) {
    return next(error);
  }
}

async function deletePost(req, res, next) {
  try {
    const { slug } = req.params;
    const post = await Post.findOneAndDelete({ slug });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createPost,
  listPosts,
  getPost,
  updatePost,
  deletePost
};
