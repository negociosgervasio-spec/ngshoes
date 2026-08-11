import { Schema, model, Document } from "mongoose";

interface INewsletter extends Document {
    email: string;
}

const NewsletterSchema = new Schema<INewsletter>({
    email: { type: String, required: true, unique: true }
});

export default model<INewsletter>("Newsletter", NewsletterSchema);