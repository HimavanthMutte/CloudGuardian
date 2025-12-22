import mongoose from 'mongoose';

const LogSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: ['ids', 'system_audit', 'attack'],
        required: true,
    },
    // Common fields
    timestamp: {
        type: Date,
        default: Date.now,
    },
    severity: {
        type: String, // 'low', 'medium', 'high', 'critical'
    },
    message: {
        type: String,
        required: true,
    },
    // IDS specific
    sourceIp: String,
    destinationIp: String,
    protocol: String,

    // Audit specific
    action: String,
    actorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },

    // Attack specific
    attackType: String,
    details: mongoose.Schema.Types.Mixed, // Flexible for various attack parameters
}, {
    timestamps: true
});

// Index for efficient querying by category and time
LogSchema.index({ category: 1, timestamp: -1 });

export default mongoose.models.Log || mongoose.model('Log', LogSchema);
