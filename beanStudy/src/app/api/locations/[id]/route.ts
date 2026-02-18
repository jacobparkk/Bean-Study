import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import { getLocationById, updateLocation, deleteLocation } from "@/controllers/locationController";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params; 
  await connectMongoDB();

  try {
    const location = await getLocationById(id);

    if (!location) {
      return NextResponse.json({ success: false, error: "Location not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, location });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to fetch location" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await connectMongoDB();

  try {
    const data = await req.json();
    const updated = await updateLocation(id, data);

    if (!updated) {
      return NextResponse.json({ success: false, error: "Location not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, location: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to update location" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await connectMongoDB();

  try {
    const deleted = await deleteLocation(id);

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Location not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Location deleted" });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete location" },
      { status: 500 }
    );
  }
}
