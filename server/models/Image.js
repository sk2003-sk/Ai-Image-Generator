import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
    prompt: String,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Image", ImageSchema);