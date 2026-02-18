import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import FavoriteModel from "@/models/favorite";

export async function GET() {
  await connectMongoDB();
  try {
    const favorites = await FavoriteModel.find().lean();
    return NextResponse.json({ success: true, favorites });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch favorites" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  await connectMongoDB();

  try {
    const body = await request.json();
    const favorite = await FavoriteModel.create(body);

    return NextResponse.json({ success: true, favorite });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create favorite" },
      { status: 500 }
    );
  }
}
