import User from '../Models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { generateAccessToken } from "../Utils/tokenGenerating.js";

export const register = async (req, res) => {
    const { email, phone, password, role } = req.body; // Removed 'token' from req.body

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({ email, phone, password: hashedPassword, role });

        // Generate token
        newUser.token.accessToken = generateAccessToken(newUser);

        // Save user
        await newUser.save();

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                ...newUser.toObject(),
                token: {
                    accessToken: newUser.token.accessToken,
                },
            },
        });
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: 'Error registering user' });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate token
        const accessToken = generateAccessToken(user);
        user.token.accessToken = accessToken; // Corrected token assignment
        await user.save();

        // Sign JWT Token
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

        res.json({
            message: 'Login successful',
            token: token,
            user: {
                email: user.email,
                role: user.role,
                accessToken: user.token.accessToken,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error logging in' });
    }
};

