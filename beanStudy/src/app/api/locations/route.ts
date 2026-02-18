import { NextResponse } from "next/server";
import { getLocations } from "../../../controllers/locationController";

export async function GET() {
  try {
    const locations = await getLocations();
    return NextResponse.json({ success: true, locations });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch locations",
      },
      { status: 500 }
    );
  }
}
