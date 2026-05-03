import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function GET() {
  try {
    await connectDB();

    const token = (await cookies()).get("token")?.value;

    if (!token) {
      return Response.json({ message: "Not authenticated" }, { status: 401 });
    }

    const decoded: any = verifyToken(token);

    const user = await User.findById(decoded.id).select("-password");

    return Response.json(user);
  } catch (error) {
    return Response.json({ message: "Invalid token" }, { status: 401 });
  }
}