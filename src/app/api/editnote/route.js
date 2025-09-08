import React from "react";
import noteModel from "../../../../lib/models/noteModel";
import { NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/config/db";
import jwt from "jsonwebtoken";

ConnectDB();

export async function POST(request) {
  const { id } = await request.json();
  const token = await request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ token: token });
  }
  if (token) {
    const validateToken = jwt.verify(token, process.env.SECRET_KEY);
    if (validateToken) {
      try {
        const response = await noteModel.findOne({ _id: id });
        return NextResponse.json({
          success: true,
          data: response,
          token: token,
        });
      } catch (error) {
        return NextResponse.json({
          message: "Something went wrong!",
          success: false,
          error: error,
        });
      }
    }
  }
}
