"use client";

const priorityStyles: Record<string, string> = {
  high: "bg-red-100 text-red-600",
  medium: "bg-yellow-100 text-yellow-600",
  low: "bg-green-100 text-green-600",
};

export default function TaskCard({ task, refresh, setEditingTask, setOpenModal }: any) {
  const overdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "completed";

  const updateStatus = async (status: string) => {
    await fetch(`/api/tasks/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    refresh();
  };

  const deleteTask = async () => {
    if (!confirm("Delete this task?")) return;
    await fetch(`/api/tasks/${task._id}`, { method: "DELETE" });
    refresh();
  };

  return (
    // <div className={`bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition-shadow ${overdue ? "border-red-300" : "border-gray-100"}`}>
     <div className={`bg-white rounded-xl p-4 border shadow-sm hover:shadow-md transition-all ${
  overdue ? "border-red-300" : "border-gray-200"
}`}>

      {/* Title + Priority */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">{task.title}</h3>
        {task.priority && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${priorityStyles[task.priority] || "bg-gray-100 text-gray-500"}`}>
            {task.priority}
          </span>
        )}
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Due Date */}
      {task.dueDate && (
        <p className={`text-xs mb-3 ${overdue ? "text-red-500 font-medium" : "text-gray-400"}`}>
          {overdue ? "⚠ Overdue · " : "📅 "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      {/* Status Action Button */}
      <div className="mt-3">
        {(task.status === "todo" || !task.status) && (
          <button
            onClick={() => updateStatus("in-progress")}
            // className="w-full text-sm font-semibold bg-red-900 hover:bg-red-600 active:bg-red-700 text-black py-2 rounded-lg transition cursor-pointer"
            className="w-full text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg transition cursor-pointer"
          >
            ▶ Start
          </button>
        )}
        {task.status === "in-progress" && (
          <button
            onClick={() => updateStatus("completed")}
            // className="w-full text-sm font-semibold bg-red-900 hover:bg-green-600 active:bg-green-700 text-black py-2 rounded-lg transition cursor-pointer"
            className="w-full text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg transition cursor-pointer"
          >
            ✓ Complete
          </button>
        )}
        {task.status === "completed" && (
          <button
            onClick={() => updateStatus("todo")}
            // className="w-full text-sm font-semibold bg-gray-900 hover:bg-gray-600 active:bg-gray-700 text-black py-2 rounded-lg transition cursor-pointer"
            className="w-full text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg transition cursor-pointer"
          >
            ↩ Reopen
          </button>
        )}
      </div>

      {/* Edit / Delete */}
      <div className="flex justify-between mt-2">
        <button
          onClick={() => { setEditingTask(task); setOpenModal(true); }}
          // className="text-xs text-blue-400 hover:text-blue-600 transition cursor-pointer"
          className="w-full text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg transition cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={deleteTask}
          // className="text-xs text-red-400 hover:text-red-600 transition cursor-pointer"
          className="w-full text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg transition cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
