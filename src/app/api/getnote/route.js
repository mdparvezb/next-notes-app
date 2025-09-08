import { NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/config/db";
import noteModel from "../../../../lib/models/noteModel";
import jwt from "jsonwebtoken";

StartDB();

export async function StartDB() {
  await ConnectDB();
}

export async function POST(request) {
  const data = await request.json();
  const token = await request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ token: token });
  }
  if (token) {
    const validateToken = jwt.verify(token, process.env.SECRET_KEY);
    if (validateToken) {
      try {
        const response = await noteModel.find({ email: data.email });
        return NextResponse.json({
          data: response,
          success: true,
          token: token,
        });
      } catch (error) {
        return NextResponse.json({
          message: "Internal server error",
          success: false,
          token: token,
        });
      }
    }
  }
}
