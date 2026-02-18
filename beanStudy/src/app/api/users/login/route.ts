import {NextResponse} from "next/server";
import { authenticateUser } from "../../../../controllers/userController";

export async function POST(request: Request) {
    try {
        const {username, password} = await request.json();

        if (!username || !password) {
            return NextResponse.json({error: "Missing required fields"}, {status: 400});
        }
        const user = await authenticateUser(username, password);
        if (!user) {
            return NextResponse.json({error: "Invalid credentials"}, {status: 401});
        }
        return NextResponse.json(
            {
                success: true,
                message: "Login successful",
                user,
            },
            {status: 200}
        );
    } catch (error: unknown) {
        return NextResponse.json(
        {
            success: false,
            error: error instanceof Error ? error.message : "Login failed",
        },
            {status: 500}
        );
    }
}
        