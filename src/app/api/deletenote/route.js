import React from "react";
import noteModel from "../../../../lib/models/noteModel";
import { NextResponse } from "next/server";
import { ConnectDB } from "../../../../lib/config/db";
import jwt from "jsonwebtoken";

ConnectDB();
export async function DELETE(request) {
  const id = await request.nextUrl.searchParams.get("id");
  const token = await request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ token: token });
  }

  if (token) {
    const validateToken = jwt.verify(token, process.env.SECRET_KEY);
    if (validateToken) {
      try {
        await noteModel.findByIdAndDelete(id);
        return NextResponse.json({
          message: "Successfully deleted",
          success: true,
          token: token,
        });
      } catch (error) {
        return NextResponse.json({
          message: "Something went wrong!",
          success: false,
          token: token,
        });
      }
    }
  }
}
