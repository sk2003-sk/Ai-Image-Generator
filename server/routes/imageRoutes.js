import express from "express";
import Image from "../models/Image.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

/* GENERATE IMAGE */
router.post("/", async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        // Using Lorem Picsum - generates beautiful random photos
        const imageUrl = `https://picsum.photos/512/512?random=${Math.random()}`;
        
        const response = await fetch(imageUrl);
        const buffer = await response.arrayBuffer();
        const base64Data = Buffer.from(buffer).toString('base64');
        
        // Save to MongoDB
        const savedImage = await Image.create({
            prompt: prompt || "random image",
            image: base64Data
        });

        res.status(200).json(savedImage);

    } catch (err) {
        console.error("SERVER ERROR:", err);
        res.status(500).json({ error: "Image generation failed", details: err.message });
    }
});

/* HISTORY */
router.get("/", async (req, res) => {
    try {
        const images = await Image.find().sort({ createdAt: -1 });
        res.json(images);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch history" });
    }
});

/* CLEAR HISTORY */
router.delete("/", async (req, res) => {
    try {
        await Image.deleteMany({});
        res.json({ message: "History cleared successfully" });
    } catch (err) {
        console.error("Error clearing history:", err);
        res.status(500).json({ error: "Failed to clear history" });
    }
});

export default router;