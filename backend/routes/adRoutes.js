
import express from "express";
import upload from "../middleware/upload.js";

import {
    uploadAd,
    getAds,
    deleteAd
} from "../controllers/adController.js";

const router = express.Router();

router.post("/upload", upload.single("image"), uploadAd);
router.get("/", getAds);
router.delete("/:id", deleteAd);

export default router;
 