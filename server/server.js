import express from "express";
import cors from "cors";
import { PORT } from "./config/serverConfig.js";
import photoRoutes from "./routes/photoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
	res.json({ message: "📸 PhotoBooth API running..." });
});

app.use("/api/photos", photoRoutes);

app.listen(PORT, () =>
	console.log(`✅ Server running at http://localhost:${PORT}`)
);
