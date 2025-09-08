import { NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/config/db";
import userModel from "../../../../lib/models/userModel";
import bcrypt from "bcrypt";

StartDB();
export async function StartDB() {
  await ConnectDB();
}

// User Signup
export async function POST(request) {
  const data = await request.json();
  data.password = await bcrypt.hash(data.password, 10);
  try {
    const existUser = await userModel.findOne({ email: data.email });
    if (existUser) {
      return NextResponse.json({
        message: "User email already registered",
        success: false,
      });
    } else {
      await userModel.create({
        username: data.username,
        email: data.email,
        password: data.password,
      });
      return NextResponse.json({
        message: "User registered successfully",
        success: true,
      });
    }
  } catch (error) {
    return NextResponse.json({
      message: "User registration failed",
      error,
      success: false,
    });
  }
}
