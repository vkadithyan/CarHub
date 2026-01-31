import mongoose from 'mongoose';

interface IConversation extends mongoose.Document {
  customerId: mongoose.Types.ObjectId;
  agentId: mongoose.Types.ObjectId;
  carId?: mongoose.Types.ObjectId;
  lastMessage?: string;
  lastMessageTime?: Date;
  active: boolean;
  createdAt: Date;
}

const conversationSchema = new mongoose.Schema<IConversation>(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    carId: { type: mongoose.Schema.Types.ObjectId, ref: 'Car' },
    lastMessage: String,
    lastMessageTime: Date,
    active: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<IConversation>('Conversation', conversationSchema);
