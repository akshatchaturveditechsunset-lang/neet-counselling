import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  previousStatus: { type: String },
  newStatus: { type: String, required: true },
  comments: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

const leadSchema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true },
  mobileNumber: { type: String, required: true, index: true },
  email: { type: String, lowercase: true, trim: true },
  courseInterest: { type: String, enum: ['PG', 'MDS'], required: true },
  neetYear: { type: Number, required: true },
  neetRank: { type: Number },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'],
    default: 'New',
    index: true
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  history: [historySchema]
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);