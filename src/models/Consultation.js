import mongoose from 'mongoose';

const ConsultationSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    doctorName: { type: String, required: true },
    treatmentDurationSeconds: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    diagnosis: { type: String },
    notes: { type: String },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Prevent mongoose from compiling the model multiple times in Next.js development
export default mongoose.models.Consultation || mongoose.model('Consultation', ConsultationSchema);
