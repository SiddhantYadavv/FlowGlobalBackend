import { Router } from "express";

import upload from "../middleware/upload.js";

import { createCheckIn } from "../controllers/checkin.controller.js";

const router = Router();

router.post(
    "/",
    upload.single("image"),
    createCheckIn
);

export default router;