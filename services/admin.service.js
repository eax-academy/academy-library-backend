import Resource from '../models/resource.model.js';

// Approve pending resource
export async function approveResource(req, res) {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Feature a resource on homepage
export async function featureResource(req, res) {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { featured: true },
      { new: true }
    );
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
