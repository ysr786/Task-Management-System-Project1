import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { generateToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await User.findOne({ email });
  if (!user) {
    return Response.json({ message: "Invalid credentials" }, { status: 400 });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return Response.json({ message: "Invalid credentials" }, { status: 400 });
  }

  const token = generateToken(user);

  (await cookies()).set("token", token, {
    httpOnly: true,
    path: "/",
    secure: false,
  });

  return Response.json({
    user: { name: user.name, email: user.email },
  });
}