import mongoose from 'mongoose';

const BlockedIpSchema = new mongoose.Schema({
    ip: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    reason: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['BLOCKED', 'UNBLOCKED'],
        default: 'BLOCKED',
    },
    blockedAt: {
        type: Date,
        default: Date.now,
    },
    // IDS Metadata
    metadata: {
        attackType: String,
        lastDetectedAt: Date,
        source: {
            type: String,
            default: 'MANUAL', // 'IDS' or 'MANUAL'
        }
    }
}, {
    timestamps: true
});

export default mongoose.models.BlockedIp || mongoose.model('BlockedIp', BlockedIpSchema);
