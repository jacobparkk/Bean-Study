import connectMongoDB from "@/lib/mongodb";
import LocationModel from "@/models/location";

export async function createLocation(data: {
    yelpId?: string;
    name: string;
    imageUrl: string;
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
}) {
    await connectMongoDB();
    return await LocationModel.create(data);
}

export async function getLocations() {
    await connectMongoDB();
    return await LocationModel.find().lean();
}

export async function getLocationByYelpId(yelpId: string) {
    await connectMongoDB();
    return await LocationModel.findOne({ yelpId }).lean();
}

export async function getLocationById(id: string) {
    await connectMongoDB();
    return await LocationModel.findById(id).lean();
}

export async function deleteLocation(id: string) {
    await connectMongoDB();
    return await LocationModel.findByIdAndDelete(id);
}

export async function updateLocation(id: string, data: Partial<{
    yelpId?: string;
    name: string;
    imageUrl: string;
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
}>) {
    await connectMongoDB();
    return await LocationModel.findByIdAndUpdate(id, data, { new: true });
}