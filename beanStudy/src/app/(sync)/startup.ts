import { syncYelpToDB } from "@/lib/syncYelp";

let hasRun = false;

export async function initSync() {
  if (hasRun) return; 
  hasRun = true;

  console.log(">>> Running initial Yelp → DB sync...");
  try {
    await syncYelpToDB();
    console.log(">>> Initial sync complete.");
  } catch (err) {
    console.error("Sync failed:", err);
  }
}
initSync();
