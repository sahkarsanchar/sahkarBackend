import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, "Username is required"], trim: true, },
        email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"], },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 6,
            trim: true
        },
        role: { type: String, enum: ["user", "admin"], default: "user", },
        permissions: {  
            type: [String],
            default: []
        }
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;