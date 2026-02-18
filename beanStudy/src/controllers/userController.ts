import connectMongoDB from "@/lib/mongodb";
import UserModel from "@/models/user";
import bcrypt from "bcryptjs";

export async function createUser(input: {
    username: string;
    email: string;
    password: string;
    role?: 'admin' | 'user';
}) {
    await connectMongoDB();
    const {username, email, password, role} = input;
    const existing = await UserModel.findOne({ $or: [{ username }, { email }] });
    if (existing) {
        throw new Error("User already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
        username,
        email,
        password: hashedPassword,
        role: role ?? 'user',
    });
    return user;
}

export async function authenticateUser(username: string, password: string) {
    await connectMongoDB();
    const user = await UserModel.findOne({ username });
    if (!user) {
        return null;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return null;
    }
    return {
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
    };
}

export async function getUserById(id: string) {
    await connectMongoDB();
    const user = await UserModel.findById(id).lean();
    if (!user) {
        return null;
    }
    return {
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
    };
}
