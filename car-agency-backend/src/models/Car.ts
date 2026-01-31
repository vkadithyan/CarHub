import mongoose from 'mongoose';

interface ICar extends mongoose.Document {
  make: string;
  model: string;
  year: number;
  price: number;
  color: string;
  mileage: number;
  fuelType: string;
  transmission: string;
  description: string;
  images: string[];
  agentId: mongoose.Types.ObjectId;
  available: boolean;
  createdAt: Date;
}

const carSchema = new mongoose.Schema<ICar>(
  {
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    price: { type: Number, required: true },
    color: { type: String, required: true },
    mileage: { type: Number, required: true },
    fuelType: { type: String, required: true },
    transmission: { type: String, required: true },
    description: String,
    images: [String],
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    available: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<ICar>('Car', carSchema);
