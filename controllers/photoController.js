import Photo from "../models/Photo.js";
import Selection from "../models/Selection.js";
import User from "../models/user.js";

// 📤 Upload Photos
export const uploadPhotos = async (req, res) => {
    try {
        const { userId } = req.body;

        const files = req.files;

        const photos = files.map(file => ({
            user: userId,
            url: `/uploads/${file.filename}`
        }));

        await Photo.insertMany(photos);

        res.json({ message: "Photos uploaded successfully" });

    } catch (error) {
        res.status(500).json({ message: "Upload failed" });
    }
};


// 📸 Get User Photos
export const getUserPhotos = async (req, res) => {
    try {
        const userId = req.user.id;

        const photos = await Photo.find({ user: userId });

        res.json({ photos });

    } catch (error) {
        res.status(500).json({ message: "Error fetching photos" });
    }
};

// get user selected photos

// export const getSelectedPhotos = async (req, res) => {
//     try {
//         const userId = req.user.id;

//         const selection = await Selection.findOne({ user: userId })
//             .populate("selected"); // 🔥 THIS LINE FIXES YOUR ISSUE

//         if (!selection) {
//             return res.json({ selectedPhotos: [] });
//         }

//         console.log("Populated photos:", selection.selected); // debug

//         res.json({
//             selectedPhotos: selection.selected
//         });

//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Server error" });
//     }
// };



export const getUserStats = async (req, res) => {
    try {
        const userId = req.params.id;

        const totalPhotos = await Photo.countDocuments({ user: userId });

        const selection = await Selection.findOne({ user: userId });
        const selectedPhotos = selection ? selection.selected.length : 0;

        res.json({ totalPhotos, selectedPhotos });

    } catch (error) {
        res.status(500).json({ message: "Error fetching stats" });
    }
};



export const getUsers = async (req, res) => {
    try {
        const users = await User.find({ isAdmin: false }).select("-password");
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users" });
    }
};