import {NextResponse} from "next/server";
import {createUser} from "../../../../controllers/userController";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {username, email, password, role} = body;

        if (!username || !email || !password) {
            return NextResponse.json({error: "Missing required fields"}, {status: 400});
        }

        const user = await createUser({username, email, password, role});
        return NextResponse.json(
            {
                success: true,
                message: "User created",
                user: {
                    username: user.username,
                    email: user.email,
                    role: user.role,
                },
            },
            {status: 201}
        );
    } catch (error: unknown) {
        return NextResponse.json(
        {
            success: false,
            error: error instanceof Error ? error.message : "Registration failed",
        },
            {status: 400}
        );
    }
}