import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { getUserFromToken } from "@/lib/auth";

export async function GET() {
  await connectDB();

  const user = await getUserFromToken();
  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const tasks = await Task.find({ userId: user.id }).sort({
    createdAt: -1,
  });

  return Response.json(tasks);
}


export async function POST(req: Request) {
  await connectDB();

  const user = await getUserFromToken();
  if (!user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { title, description, dueDate, priority } =
    await req.json();

  if (!title) {
    return Response.json(
      { message: "Title is required" },
      { status: 400 }
    );
  }

  const task = await Task.create({
    title,
    description,
    dueDate,
    priority,
    status: "todo",
    userId: user.id,
  });

  return Response.json(task);
}





// import { connectDB } from "@/lib/db";
// import Task from "@/models/Task";
// import { getUserFromToken } from "@/lib/auth";

// export async function GET() {
//   try {
//     await connectDB();

//     const user = await getUserFromToken();

//     if (!user) {
//       return Response.json(
//         { message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const tasks = await Task.find({ userId: user.id }).sort({
//       createdAt: -1,
//     });

//     return Response.json(tasks, { status: 200 });
//   } catch (error) {
//     console.error("GET TASKS ERROR:", error);

//     return Response.json(
//       { message: "Server error" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(req: Request) {
//   try {
//     await connectDB();

//     const user = await getUserFromToken();

//     if (!user) {
//       return Response.json(
//         { message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { title, description, dueDate, priority } =
//       await req.json();

//     if (!title) {
//       return Response.json(
//         { message: "Title is required" },
//         { status: 400 }
//       );
//     }

//     const task = await Task.create({
//       title,
//       description,
//       dueDate,
//       priority,
//       status: "todo",
//       userId: user.id,
//     });

//     return Response.json(task, { status: 201 });
//   } catch (error) {
//     console.error("CREATE TASK ERROR:", error);

//     return Response.json(
//       { message: "Server error" },
//       { status: 500 }
//     );
//   }
// }