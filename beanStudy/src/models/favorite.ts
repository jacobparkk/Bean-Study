import mongoose, { Schema, models, Model } from "mongoose";

export interface Favorite {
  userId: string;
  name: string;
  location?: string;
  notes?: string;
  yelpId?: string;
  rating?: number;
  reviewCount?: number;
  url?: string;
}

const FavoriteSchema = new Schema<Favorite>(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    location: { type: String },
    notes: { type: String },
    yelpId: { type: String },
    rating: { type: Number },
    reviewCount: { type: Number },
    url: { type: String },
  },
  { timestamps: true }
);

const FavoriteModel: Model<Favorite> =
  models.Favorite || mongoose.model<Favorite>("Favorite", FavoriteSchema);

export default FavoriteModel;
