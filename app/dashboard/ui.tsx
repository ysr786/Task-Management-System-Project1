// "use client";

// import { useEffect, useState } from "react";
// import Sidebar from "@/components/Sidebar";
// import TaskColumn from "@/components/TaskColumn";
// import TaskModal from "@/components/TaskModal";

// export default function DashboardClient() {
//   const [tasks, setTasks] = useState<any[]>([]);
//   const [open, setOpen] = useState(false);
//   const [editingTask, setEditingTask] = useState<any>(null);

//   const fetchTasks = async () => {
//     const res = await fetch("/api/tasks");
//     const data = await res.json();
//     setTasks(data);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const refresh = () => fetchTasks();

//   const filter = (status: string) =>
//     tasks.filter((t) => t.status === status);

//   return (
//     <div className="flex h-screen">
//       <Sidebar />

//       <div className="flex-1 p-6">
//         <div className="flex justify-between mb-4">
//           <h1 className="text-2xl font-bold">Dashboard</h1>

//           <button
//             onClick={() => {
//               setEditingTask(null);
//               setOpen(true);
//             }}
//             className="bg-black text-white px-4 py-2"
//           >
//             + Task
//           </button>
//         </div>

//         <div className="grid grid-cols-3 gap-4">
//           <TaskColumn
//             title="To Do"
//             tasks={filter("todo")}
//             refresh={refresh}
//             setEditingTask={setEditingTask}
//             setOpenModal={setOpen}
//           />

//           <TaskColumn
//             title="In Progress"
//             tasks={filter("in-progress")}
//             refresh={refresh}
//             setEditingTask={setEditingTask}
//             setOpenModal={setOpen}
//           />

//           <TaskColumn
//             title="Completed"
//             tasks={filter("completed")}
//             refresh={refresh}
//             setEditingTask={setEditingTask}
//             setOpenModal={setOpen}
//           />
//         </div>

//         {open && (
//           <TaskModal
//             close={() => setOpen(false)}
//             refresh={refresh}
//             editingTask={editingTask}
//           />
//         )}
//       </div>
//     </div>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskColumn from "@/components/TaskColumn";
import TaskModal from "@/components/TaskModal";
import toast from "react-hot-toast";

export default function DashboardClient() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    setLoading(true);
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const refresh = () => fetchTasks();

  const filter = (status: string) =>
    tasks.filter((t) => t.status === status);

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">
            Your Tasks
          </h1>

          <button
            onClick={() => {
              setEditingTask(null);
              setOpen(true);
            }}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            + New Task
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-gray-500">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="text-gray-500">
            No tasks yet. Create your first task 🚀
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-5">
            <TaskColumn
              title="To Do"
              tasks={filter("todo")}
              refresh={refresh}
              setEditingTask={setEditingTask}
              setOpenModal={setOpen}
            />
            <TaskColumn
              title="In Progress"
              tasks={filter("in-progress")}
              refresh={refresh}
              setEditingTask={setEditingTask}
              setOpenModal={setOpen}
            />
            <TaskColumn
              title="Done"
              tasks={filter("completed")}
              refresh={refresh}
              setEditingTask={setEditingTask}
              setOpenModal={setOpen}
            />
          </div>
        )}

        {/* Modal */}
        {open && (
          <TaskModal
            close={() => setOpen(false)}
            refresh={() => {
              refresh();
              toast.success("Task updated");
            }}
            editingTask={editingTask}
          />
        )}
      </div>
    </div>
  );
}