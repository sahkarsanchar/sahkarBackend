import User from "../Models/User.js";
import jwt from "jsonwebtoken"

const generateToken = async (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'Hello@123', {
        expiresIn: '1h'
    })
}

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists." });
        }

        const user = new User({
            name,
            email,
            password,
            role: role || "user",
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email) {
            return res.status(404).json({ msg: "Email is requied" });
        }

        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ msg: "User Not Found" });
        }

        if (password !== user.password) {
            return res.status(400).json({ msg: "password didnt match" });
        }

        const token = await generateToken(user._id);

        return res.status(200).json({
            token: token,
            user: user,
            msg: "Login Successful"

        })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        res.status(200).json({ count: users.length, users });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;
        const update = { name, email };
        if (password && password.trim() !== "") {
            update.password = password;
        }
        const user = await User.findByIdAndUpdate(id, update, { new: true });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ success: true, user });
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            deletedUser: user,
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const updatePermissions = async (req, res) => {
  try {
    const { id } = req.params;
    const { permissions } = req.body;

    console.log("Updating user:", id);
    console.log("Permissions received:", permissions);
    const selectedPermissions = permissions?.selectedPermissions || [];

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    if (!Array.isArray(selectedPermissions)) {
      return res.status(400).json({ success: false, message: "Permissions must be an array" });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { permissions: selectedPermissions },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User permissions updated successfully",
      user,
    });
  } catch (error) {
    console.error("Error updating permissions:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
