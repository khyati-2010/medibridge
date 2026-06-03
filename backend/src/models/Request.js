import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientSymptom: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
}, { timestamps: true });

export default mongoose.model('Request', requestSchema);
