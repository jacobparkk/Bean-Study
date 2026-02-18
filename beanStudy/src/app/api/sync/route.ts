import { NextResponse } from "next/server";
import LocationModel from "@/models/location";
import connectMongoDB from "@/lib/mongodb";

export async function GET() {
  await connectMongoDB();

  console.log(">>> SYNC: Fetching from Yelp...");

  try {
    const searchRes = await fetch(
      `https://api.yelp.com/v3/businesses/search?location=Athens,GA&categories=coffee,cafes,libraries,bookstores,tea&limit=50`,
      {
        headers: {
          Authorization: `Bearer ${process.env.YELP_API_KEY}`,
        },
      }
    );

    if (!searchRes.ok) {
      return NextResponse.json(
        { error: "Failed to fetch Yelp search results" },
        { status: searchRes.status }
      );
    }

    const searchData = await searchRes.json();
    const businesses = searchData.businesses || [];

    console.log(`>>> SYNC: Found ${businesses.length} businesses`);

    let created = 0;
    let updated = 0;

    for (const b of businesses) {
      const detailsRes = await fetch(
        `https://api.yelp.com/v3/businesses/${b.id}?locale=en_US`,
        {
          headers: {
            Authorization: `Bearer ${process.env.YELP_API_KEY}`,
          },
        }
      );

      const detailData = detailsRes.ok ? await detailsRes.json() : {};

      const payload = {
        yelpId: b.id,
        name: b.name,
        imageUrl: b.image_url || "",
        description: b.categories?.[0]?.title || "",
        url: b.url,
        rating: b.rating,
        reviewCount: b.review_count,
        displayPhone: b.display_phone,
        location: {
          displayAddress: b.location?.display_address || [],
        },
        openNow:
          detailData.hours?.[0]?.is_open_now ??
          (b.is_closed !== undefined ? !b.is_closed : null),
        hours: detailData.hours || null,
      };

      const existing = await LocationModel.findOne({ yelpId: b.id });

      if (existing) {
        await LocationModel.updateOne({ yelpId: b.id }, { $set: payload });
        updated++;
      } else {
        await LocationModel.create(payload);
        created++;
      }
    }

    console.log(`>>> SYNC DONE — Created: ${created}, Updated: ${updated}`);

    return NextResponse.json({
      success: true,
      created,
      updated,
      total: businesses.length,
    });
  } catch (err: any) {
    console.error("SYNC ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
