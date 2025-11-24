import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String },
    tags: [String],
    subject: { type: String },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
    description: { type: String },
    fileUrl: { type: String },
    externalLink: { type: String },
    approved: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export default mongoose.model('Resource', resourceSchema);
