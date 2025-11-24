import Bookmark from '../models/bookmark.model.js';
import Resource from '../models/resource.model.js';

export async function getBookmarks(req, res) {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).populate('resource');
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function toggleBookmark(req, res) {
  try {
    const { resourceId } = req.body;
    const existing = await Bookmark.findOne({ user: req.user.id, resource: resourceId });
    if (existing) {
      await existing.deleteOne();
      return res.json({ message: 'Bookmark removed' });
    }
    await Bookmark.create({ user: req.user.id, resource: resourceId });
    res.json({ message: 'Bookmark added' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
