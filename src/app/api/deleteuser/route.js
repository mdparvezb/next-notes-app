import { NextResponse } from "next/server";
import userModel from "../../../../lib/models/userModel";
import { NextURL } from "next/dist/server/web/next-url";
import noteModel from "../../../../lib/models/noteModel";

const { ConnectDB } = require("../../../../lib/config/db");

ConnectDB();

export async function DELETE(request) {
  const email = await request.nextUrl.searchParams.get("email");

  try {
    const user = await userModel.findOneAndDelete({ email: email });
    const deletesNotes = await noteModel.deleteMany({ email: email });
    return NextResponse.json({
      message: "User deleted Successfully",
      success: true,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Internal server error",
      success: false,
    });
  }
}
