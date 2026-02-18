import LocationModel from "@/models/location";
import connectMongoDB from "@/lib/mongodb";

export async function syncYelpToDB() {
  await connectMongoDB();

  try {
    console.log(">>> Syncing Yelp → DB...");

    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/yelp?location=Athens,GA`);
    const data = await res.json();

    if (!data.businesses) {
      console.log("No businesses returned from Yelp route.");
      return;
    }

    let created = 0;
    let updated = 0;

    for (const loc of data.businesses) {
      const existing = await LocationModel.findOne({ yelpId: loc.id });

      const payload = {
        yelpId: loc.id,
        name: loc.name,
        imageUrl: loc.image_url,
        description: loc.categories?.[0]?.title || "",
        url: loc.url,
        rating: loc.rating,
        reviewCount: loc.review_count,
        displayPhone: loc.display_phone,
        location: {
          displayAddress: loc.location?.display_address || [],
        },
        openNow: loc.open_now ?? null,
        hours: loc.hours || null,
      };

      if (existing) {
        await LocationModel.updateOne({ yelpId: loc.id }, { $set: payload });
        updated++;
      } else {
        await LocationModel.create(payload);
        created++;
      }
    }

    console.log(`>>> DONE SYNCING: created ${created}, updated ${updated}`);
  } catch (err) {
    console.error("Sync error:", err);
  }
}
