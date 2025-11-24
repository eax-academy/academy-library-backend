import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'instructor', 'admin'], default: 'student' },
    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }]
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
