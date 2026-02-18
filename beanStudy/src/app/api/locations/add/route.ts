import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import Location from "@/models/location";

export async function POST(req: Request) {
  try {
    await connectMongoDB();

    const body = await req.json();

    const { name, imageUrl, description } = body;

    if (!name || !imageUrl || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }


    const newLocation = await Location.create(body);

    return NextResponse.json(
      { message: "Location added", location: newLocation },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to add location" },
      { status: 500 }
    );
  }
}
