import mongoose from "mongoose";

const selectionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    selected: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Photo"
        }
    ]
}, {
    timestamps: true
});

export default mongoose.model("Selection", selectionSchema);