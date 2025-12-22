import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title for this blog post.'],
        trim: true,
    },
    content: {
        type: String,
        required: [true, 'Please provide content for this blog post.'],
    },
    excerpt: {
        type: String,
        trim: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    authorName: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
        required: false,
    },
    tags: [{
        type: String,
        trim: true,
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true
});

// Index for faster queries
BlogSchema.index({ createdAt: -1 });
BlogSchema.index({ author: 1 });

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
