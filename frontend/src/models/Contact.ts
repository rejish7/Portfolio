import mongoose, { Schema, Document, Model } from "mongoose";

export interface IContactUtm {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
}

export interface IContact extends Document {
  name: string;
  email: string;
  message: string;
  /** Originating form/page, e.g. "website-development-australia". */
  source?: string;
  // Structured Australia landing-page fields (optional for other forms)
  businessType?: string;
  requirement?: string;
  existingUrl?: string;
  details?: string;
  utm?: IContactUtm;
  createdAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true },
    source: { type: String, default: undefined },
    businessType: { type: String, default: undefined },
    requirement: { type: String, default: undefined },
    existingUrl: { type: String, default: undefined },
    details: { type: String, default: undefined },
    utm: {
      type: {
        source: { type: String, default: undefined },
        medium: { type: String, default: undefined },
        campaign: { type: String, default: undefined },
        content: { type: String, default: undefined },
      },
      default: undefined,
      _id: false,
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: false, collection: "contacts" }
);

export const Contact: Model<IContact> =
  mongoose.models.Contact || mongoose.model<IContact>("Contact", ContactSchema);

export default Contact;
