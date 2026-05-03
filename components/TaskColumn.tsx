import TaskCard from "./TaskCard";

const columnStyles: Record<string, { header: string; dot: string; badge: string }> = {
  "To Do": {
    header: "text-gray-700",
    dot: "bg-gray-400",
    badge: "bg-gray-100 text-gray-500",
  },
  "In Progress": {
    header: "text-blue-700",
    dot: "bg-blue-400",
    badge: "bg-blue-100 text-blue-600",
  },
  "Completed": {
    header: "text-green-700",
    dot: "bg-green-400",
    badge: "bg-green-100 text-green-600",
  },
};

export default function TaskColumn({ title, tasks, refresh, setEditingTask, setOpenModal }: any) {
  const style = columnStyles[title] || columnStyles["To Do"];

  return (
    // <div className="flex flex-col bg-gray-50 rounded-2xl p-4 min-h-[500px]">
    <div className="flex flex-col bg-white rounded-2xl p-5 border shadow-sm min-h-[500px]">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-5 pb-2 border-b">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
          <h2 className={`font-semibold text-sm ${style.header}`}>{title}</h2>
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>
          {tasks.length}
        </span>
      </div>

      {/* Task Cards */}
      <div className="flex flex-col gap-4 flex-1 mt-2">
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs text-gray-400">No tasks here</p>
          </div>
        ) : (
          tasks.map((task: any) => (
            <TaskCard
              key={task._id}
              task={task}
              refresh={refresh}
              setEditingTask={setEditingTask}
              setOpenModal={setOpenModal}
            />
          ))
        )}
      </div>
    </div>
  );
}
