import mongoose, { Schema, type Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  name?: string;
  subscribedToNewsletter: boolean;
  preferences: {
    categories: string[];
    exams: string[];
  };
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String },
    subscribedToNewsletter: { type: Boolean, default: true },
    preferences: {
      categories: [{ type: String }],
      exams: [{ type: String }],
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
