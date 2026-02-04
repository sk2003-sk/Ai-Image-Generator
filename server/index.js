import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import imageRoutes from "./routes/imageRoutes.js";
import 'dotenv/config';

dotenv.config();

const app = express();

/* ✅ SIMPLE CORS */
app.use(cors());

/* JSON */
app.use(express.json());

/* Mongo */
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

/* Routes */
app.use("/api/images", imageRoutes);

/* Start */
app.listen(5050, () => {
    console.log("Server running on port 5050");
});