import express from "express";
import cors from "cors";
import morgan from "morgan";

import checkInRoutes from "./routes/checkin.routes.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Offline Check-In API Running",
    });
});

app.use("/api/checkins", checkInRoutes);

export default app;