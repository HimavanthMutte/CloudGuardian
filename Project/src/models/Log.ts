import mongoose from 'mongoose';

const LogSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: [
            'ids',          // IDS alerts
            'traffic',      // 🔥 HTTP request traffic
            'system_audit', // Admin / auth actions
            'attack'        // Correlated attack events
        ],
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

    // IDS / Traffic
    sourceIp: String,
    destinationIp: String,
    protocol: String,

    // Audit specific
    action: String,
    actorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },

    // Attack / traffic metadata
    attackType: String,
    details: mongoose.Schema.Types.Mixed,
}, {
    timestamps: true
});

// Index for efficient querying
LogSchema.index({ category: 1, timestamp: -1 });

export default mongoose.models.Log || mongoose.model('Log', LogSchema);
