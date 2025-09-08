import { NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/config/db";
import noteModel from "../../../../lib/models/noteModel";
import jwt from "jsonwebtoken";

StartDB();

export async function StartDB() {
  await ConnectDB();
}

export async function POST(request) {
  const { title, description, email } = await request.json();
  const token = await request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ token: token });
  }
  if (token) {
    const validateToken = jwt.verify(token, process.env.SECRET_KEY);
    if (validateToken) {
      try {
        await noteModel.create({ title, description, email });
        return NextResponse.json({
          message: "Note created successfully",
          token: token,
        });
      } catch (error) {
        return NextResponse.json({ message: "Error while creating Note" });
      }
    }
  }
}
