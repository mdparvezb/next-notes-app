import { ConnectDB } from "../../../../lib/config/db";
import bcrypt from "bcrypt";
import userModel from "../../../../lib/models/userModel";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

StartDB();

export async function StartDB() {
  await ConnectDB();
}

// User Sign in
export async function POST(request) {
  const loginDetails = await request.json();
  try {
    const user = await userModel.findOne({ email: loginDetails.email });

    if (user) {
      const passwordValidation = await bcrypt.compare(
        loginDetails.password,
        user.password
      );
      if (passwordValidation) {
        // creating Token
        const tokenData = {
          username: user.username,
          id: user._id,
          email: user.email,
        };
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, {
          expiresIn: "1h",
        });

        const response = NextResponse.json({
          data: { username: user.username, email: user.email },
          message: "Login successful",
          success: true,
          token
        });
        response.cookies.set("token", token, { httpOnly: true });
        return response;
      } else {
        return NextResponse.json({
          message: "User name or password incorrect",
          success: false,
        });
      }
    } else {
      return NextResponse.json({
        message: "User name or Password is wrong",
        success: false,
      });
    }
  } catch (error) {
    return NextResponse.json({
      message: "Internal server error",
      success: false,
    });
  }
}
