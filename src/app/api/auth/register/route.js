import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";



import User from "@/lib/models/UserModel";
import connectDB from "@/lib/config/db";

export async function POST(req) {
    try {
        await connectDB();

        let body;
        try {
            body = await req.json();
        } catch (err) {
            console.error("Failed to parse JSON body:", err);
            return NextResponse.json(
                { message: "Invalid JSON in request body", success: false, debug: err.message },
                { status: 400 }
            );
        }

        const { username, email, password } = body || {};

        // Validate input
        if (!username || !email || !password) {
            console.error("Missing fields:", { username, email, password });
            return NextResponse.json(
                { message: "Username, email and password are required", success: false, debug: { username, email, password } },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.error("Invalid email format:", email);
            return NextResponse.json(
                { message: "Please enter a valid email address", success: false, debug: email },
                { status: 400 }
            );
        }

        // Validate password length
        if (password.length < 6) {
            console.error("Password too short:", password);
            return NextResponse.json(
                { message: "Password must be at least 6 characters", success: false, debug: password },
                { status: 400 }
            );
        }

        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            console.error("User already exists:", existingUser);
            return NextResponse.json(
                { 
                    message: existingUser.email === email 
                        ? "User with this email already exists" 
                        : "Username is already taken",
                    success: false,
                    debug: { email, username }
                },
                { status: 409 }
            );
        }

        // Hash password
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        // Create new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
        });

        let savedUser;
        try {
            savedUser = await newUser.save();
        } catch (err) {
            // Check for Mongoose validation errors
            if (err.name === "ValidationError") {
                const validationErrors = {};
                for (const field in err.errors) {
                    validationErrors[field] = err.errors[field].message;
                }
                console.error("User validation failed:", validationErrors);
                return NextResponse.json(
                    { 
                        message: "User validation failed", 
                        success: false, 
                        debug: validationErrors 
                    },
                    { status: 400 }
                );
            }
            console.error("Error saving user:", err);
            return NextResponse.json(
                { message: "Error saving user", success: false, debug: err.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { 
                message: "User registered successfully!",
                success: true,
                user: {
                    id: savedUser._id,
                    username: savedUser.username,
                    email: savedUser.email,
                }
            },
            { status: 201 }
        );
        
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json(
            { 
                message: error.message || "Internal server error",
                success: false,
                debug: error.stack
            },
            { status: 500 }
        );
    }
}