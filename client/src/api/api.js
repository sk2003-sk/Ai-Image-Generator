import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5050",
});

export const generateImage = (prompt) =>
    API.post("/api/images", { prompt });

export const getImages = () =>
    API.get("/api/images");