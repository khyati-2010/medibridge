import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  experience: { type: Number, required: true },
  availability: { type: Boolean, default: true },
  imageUrl: { type: String }
}, { timestamps: true });

export default mongoose.model('Doctor', doctorSchema);
