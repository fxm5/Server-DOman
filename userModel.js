import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true },
        userEmail: { type: String, required: true, unique: true },
        userPassword: { type: String, required: true }
    },
    {
        versionKey: false,
        timestamps: true
    }
)

const userModel = new mongoose.model("discover-oman-users", userSchema)

export default userModel

