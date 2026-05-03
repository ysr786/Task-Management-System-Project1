import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { getUserFromToken } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await params;
  const user = await getUserFromToken();
  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const task = await Task.findById(id);
  if (!task) {
    return Response.json({ message: "Not found" }, { status: 404 });
  }

  if (task.userId.toString() !== user.id.toString()) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const updated = await Task.findByIdAndUpdate(id, body, { new: true });

  return Response.json(updated);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await params;
  const user = await getUserFromToken();
  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const task = await Task.findById(id);
  if (!task) {
    return Response.json({ message: "Not found" }, { status: 404 });
  }

  if (task.userId.toString() !== user.id.toString()) {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  await Task.findByIdAndDelete(id);

  return Response.json({ message: "Task deleted" });
}