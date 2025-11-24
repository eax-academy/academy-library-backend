import Resource from '../models/resource.model.js';

// GET all approved resources
export async function getAllResources(req, res) {
  try {
    const { search, author, difficulty, tags } = req.query;
    const filter = { approved: true };

    if (author) filter.author = author;
    if (difficulty) filter.difficulty = difficulty;
    if (tags) filter.tags = { $in: tags.split(',') };
    if (search) filter.$text = { $search: search };

    const resources = await Resource.find(filter).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// GET single resource
export async function getResourceById(req, res) {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// POST new upload (pending approval)
export async function uploadResource(req, res) {
  try {
    const { title, author, tags, subject, difficulty, description, externalLink } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const resource = new Resource({
      title,
      author,
      tags: tags ? tags.split(',') : [],
      subject,
      difficulty,
      description,
      fileUrl,
      externalLink,
      uploader: req.user?.id
    });
    await resource.save();
    res.status(201).json({ message: 'Resource submitted for approval' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
