import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/mongodb";
import FavoriteModel from "@/models/favorite";

interface ParamsPromise {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, context: ParamsPromise) {
  await connectMongoDB();
  const { id } = await context.params;

  try {
    const favorite = await FavoriteModel.findById(id).lean();
    if (!favorite) {
      return NextResponse.json(
        { success: false, error: "Favorite not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, favorite });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch favorite" },
      { status: 500 }
    );
  }
}


export async function PUT(req: Request, context: ParamsPromise) {
  await connectMongoDB();
  const { id } = await context.params; 

  try {
    const body = await req.json();
    const updated = await FavoriteModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return NextResponse.json({ success: true, favorite: updated });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Failed to update favorite" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request, context: ParamsPromise) {
  await connectMongoDB();
  const { id } = await context.params; 

  try {
    await FavoriteModel.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Deleted" });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Failed to delete favorite" },
      { status: 500 }
    );
  }
}
