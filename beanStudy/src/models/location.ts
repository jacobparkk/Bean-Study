import mongoose, { Schema, models, Model } from "mongoose";

export interface Location {
    yelpId?: string;
    name: string;
    imageUrl?: string;
    description: string;
    url?: string;
    rating?: number;
    reviewCount?: number;
    displayPhone?: string;
    location?: {
        displayAddress: string[];
    };
    hours?: unknown;
    openNow?: boolean;
}

const LocationSchema = new Schema<Location>(
  {
    yelpId: { type: String, required: false, index: true },

    name: { type: String, required: true, trim: true },


    imageUrl: { type: String, default: "", trim: true },

    description: { type: String, required: true, trim: true },

    url: { type: String, required: false, trim: true },

    rating: { type: Number, required: false },
    reviewCount: { type: Number, required: false },

    displayPhone: { type: String, required: false, trim: true },

    location: {
      displayAddress: { type: [String], default: [] },
    },

    hours: { type: Schema.Types.Mixed, required: false },

    openNow: { type: Boolean, required: false },
  },
  { timestamps: true }
);

const LocationModel: Model<Location> =
  models.Location || mongoose.model<Location>("Location", LocationSchema);

export default LocationModel;
