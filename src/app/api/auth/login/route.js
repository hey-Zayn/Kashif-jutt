import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sign } from '@tsndr/cloudflare-worker-jwt';

import connectDB from "@/lib/config/db";
import User from "@/lib/models/UserModel";

// Helper: encode session as URI component
function encodeSession(user) {
    // Only store minimal info in session (id, email)
    return encodeURIComponent(JSON.stringify({
        id: user._id.toString(),
        email: user.email
    }));
}

export async function POST(req) {
    await connectDB();
    try {
        const { email, password } = await req.json();

        // Input validation
        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required", success: false },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { message: "Invalid credentials", success: false },
                { status: 401 }
            );
        }

        const isPasswordMatch = await bcryptjs.compare(password, user.password);
        if (!isPasswordMatch) {
            return NextResponse.json(
                { message: "Invalid credentials", success: false },
                { status: 401 }
            );
        }

        // Create JWT token (optional, for API use)
        const token = await sign(
            { id: user._id.toString(), email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Prepare session cookie (for server-side session)
        const sessionValue = encodeSession(user);

        // Create response
        const response = NextResponse.json(
            { message: "Login successful", success: true, user: { id: user._id, email: user.email } },
            { status: 200 }
        );

        // Set cookies
        const isProduction = process.env.NODE_ENV === 'production';

        // Set session cookie (for /api/auth/session)
        response.cookies.set({
            name: "session",
            value: sessionValue,
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60, // 7 days
            path: "/",
            domain: isProduction ? '.forwardsols.com' : 'localhost'
        });

        // Optionally, also set JWT cookie for API use
        response.cookies.set({
            name: "authToken",
            value: token,
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60, // 7 days
            path: "/",
            domain: isProduction ? '.forwardsols.com' : 'localhost'
        });

        console.log('Login successful - session and authToken cookies set');
        return response;

    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { message: "Internal server error", success: false },
            { status: 500 }
        );
    }
}

