import express from 'express';
import BlogPost from '../models/BlogPost.js';
import { verifyAdmin } from './auth.js';

const router = express.Router();

// GET all blog posts
router.get('/', async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug });
    if (!post) {
      return res.status(404).json({ error: 'Blog post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST submit a comment to a blog post
router.post('/:slug/comment', async (req, res) => {
  try {
    const { name, text } = req.body;
    if (!name || !text) {
      return res.status(400).json({ error: 'Name and comment text are required' });
    }

    const post = await BlogPost.findOne({ slug: req.params.slug });
    if (!post) {
      return res.status(404).json({ error: 'Blog post not found' });
    }

    post.comments.push({ name, text });
    const saved = await post.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create a blog post (Admin only)
router.post('/', verifyAdmin, async (req, res) => {
  try {
    const { title, category, author, excerpt, content, readingTime } = req.body;
    if (!title || !category || !author || !excerpt || !content) {
      return res.status(400).json({ error: 'Missing required blog fields' });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const newPost = new BlogPost({
      title,
      slug,
      category,
      author,
      excerpt,
      content,
      readingTime: readingTime || '5 min read',
      publishDate: new Date().toISOString().slice(0, 10)
    });

    const saved = await newPost.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
