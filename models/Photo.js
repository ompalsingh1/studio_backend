import mongoose from "mongoose";

const photoSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    url: String
}, {
    timestamps: true
});

export default mongoose.model("Photo", photoSchema);