const model = require('../models/articles');

const getAll = (req, res) => {
  res.json(model.getAll());
};

const getOne = (req, res) => {
  const article = model.getById(req.params.id);
  if (!article) return res.status(404).json({ error: 'Article not found' });
  res.json(article);
};

const create = (req, res) => {
  const { title, author, published, content } = req.body;

  // Basic validation (required fields)
  if (!title || !author || !published || !content) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newArticle = model.add({ title, author, published, content });
  res.status(201).json(newArticle);
};

const patch = (req, res) => {
  // Reject empty patch
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: 'Empty update body' });
  }

  const updated = model.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Article not found' });

  res.json(updated);
};

const destroy = (req, res) => {
  const ok = model.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Article not found' });
  res.status(204).send();
};

module.exports = { getAll, getOne, create, patch, destroy };
