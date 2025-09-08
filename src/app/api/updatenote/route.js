import { NextResponse } from "next/server";
import noteModel from "../../../../lib/models/noteModel";

const { ConnectDB } = require("../../../../lib/config/db");

ConnectDB();

export async function PUT(request) {
  const data = await request.json();
  const id = await request.nextUrl.searchParams.get("id");
  const token = await request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ token: token });
  }
  if (token) {
    try {
      await noteModel.updateOne({ _id: id }, { $set: data });
      return NextResponse.json({ success: true, token: token });
    } catch (error) {
      return NextResponse.json({ error: error, success: false, token: token });
    }
  }
}
