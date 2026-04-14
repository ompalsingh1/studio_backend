import express from "express";
import {
    uploadPhotos,
    getUserPhotos,
    // getSelectedPhotos,
    getUserStats,
    getUsers
} from "../controllers/photoController.js";
import Selection from "../models/Selection.js";
import upload from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();


// ==============================
// 📤 UPLOAD PHOTOS (ADMIN ONLY)
// ==============================
router.post("/upload", protect, (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ message: "Admin only" });
    }

    upload.array("photos")(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }

        await uploadPhotos(req, res);
    });
});



router.get("/selected-photos/:userId", protect, async (req, res) => {
    try {
        const selection = await Selection.findOne({
            user: req.params.userId
        }).populate("selected"); // 🔥 VERY IMPORTANT

        if (!selection) {
            return res.json({ selectedPhotos: [] });
        }

        res.json({
            selectedPhotos: selection.selected
        });

    } catch (err) {
        console.error("SELECTED PHOTOS ERROR:", err);
        res.status(500).json({
            message: err.message,
            selectedPhotos: []
        });
    }
});


// ==============================
// 🖼️ GET LOGGED-IN USER PHOTOS
// ==============================
router.get("/photos", protect, getUserPhotos);
// router.get("/selected-photos", protect, getSelectedPhotos);


// ==============================
// 🎯 SELECT PHOTOS (CLIENT)
// ==============================
router.post("/select-photos", protect, async (req, res) => {
    try {
        const { selected } = req.body;

        console.log("Selected photos:", selected);

        if (!selected || selected.length === 0) {
            return res.status(400).json({ message: "No photos selected" });
        }

        let selection = await Selection.findOne({ user: req.user._id });

        if (selection) {
            selection.selected = selected; // ✅ FIXED
            await selection.save();
            console.log("UPDATED IN DB ✅");
        } else {
            selection = await Selection.create({
                user: req.user._id,
                selected: selected // ✅ FIXED
            });
            console.log("SAVED TO DB ✅");
        }

        res.json({
            success: true,
            message: "Photos saved successfully",
            data: selection
        });

    } catch (error) {
        console.error("DB ERROR:", error);
        res.status(500).json({ message: "Server error" });
    }
});


// ==============================
// 📊 GET USER STATS (ADMIN ONLY)
// ==============================
router.get("/user/:id", protect, (req, res, next) => {
    if (!req.user.isAdmin && req.user._id.toString() !== req.params.id) {
        return res.status(403).json({ message: "Admin only" });
    }
    next();
}, getUserStats);




// ==============================
// 👥 GET ALL USERS (ADMIN ONLY)
// ==============================
router.get("/users", protect, (req, res, next) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ message: "Admin only" });
    }
    next();
}, getUsers);





// ==============================
// 🚀 EXPORT ROUTER
// ==============================
export default router;