import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const location = url.searchParams.get("location") || "Athens, GA";

  const categories = ["coffee", "cafes", "libraries", "bookstores", "tea"].join(",");

  try {
    const searchRes = await fetch(
      `https://api.yelp.com/v3/businesses/search?location=${location}&categories=${categories}&limit=50`,
      {
        headers: {
          Authorization: `Bearer ${process.env.YELP_API_KEY}`,
        },
      }
    );

    const searchData = await searchRes.json();
    const businesses = searchData.businesses || [];

    const detailedBusinesses = await Promise.all(
      businesses.map(async (b: any) => {
        const detailRes = await fetch(
          `https://api.yelp.com/v3/businesses/${b.id}?locale=en_US`,
          {
            headers: {
              Authorization: `Bearer ${process.env.YELP_API_KEY}`,
            },
          }
        );

        const detailData = detailRes.ok ? await detailRes.json() : {};

        const hours = detailData.hours?.[0] || null;

        return {
          ...b,
          hours: detailData.hours || null,
          open_now:
            hours?.is_open_now ?? 
            (b.is_closed !== undefined ? !b.is_closed : null),
        };
      })
    );

    return NextResponse.json({ businesses: detailedBusinesses });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
