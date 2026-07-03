import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., MD Radio Diagnosis, MS General Surgery
  category: { type: String, enum: ['Clinical', 'Para-Clinical', 'Pre-Clinical'], required: true },
  annualFees: { type: Number, required: true },
  seats: { type: Number, default: 0 }
});

const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, index: true },
  type: { type: String, enum: ['Government', 'Private', 'Deemed'], required: true },
  stream: { type: String, enum: ['PG', 'MDS'], required: true },
  state: { type: String, required: true, index: true },
  ranking: { type: Number, default: 999 },
  recognition: { type: String, default: 'NMC Recognized' },
  courses: [courseSchema]
}, { timestamps: true });

export default mongoose.model('College', collegeSchema);