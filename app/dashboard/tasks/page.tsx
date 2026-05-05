"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskModal from "@/components/TaskModal";
import { Plus, Calendar, Pencil, Trash2, Search } from "lucide-react";

const priorityMap: Record<string, { label: string; cls: string }> = {
  high:   { label: "High",   cls: "bg-red-50 text-red-500 border border-red-200" },
  medium: { label: "Medium", cls: "bg-amber-50 text-amber-500 border border-amber-200" },
  low:    { label: "Low",    cls: "bg-emerald-50 text-emerald-600 border border-emerald-200" },
};

const statusMap: Record<string, { label: string; cls: string }> = {
  "todo":        { label: "To Do",       cls: "bg-slate-100 text-slate-500" },
  "in-progress": { label: "In Progress", cls: "bg-violet-100 text-violet-600" },
  "completed":   { label: "Completed",   cls: "bg-emerald-100 text-emerald-600" },
};

export default function TasksPage() {
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");

  const fetchTasks = async () => {
    setLoading(true);
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const fetchUser = async () => {
    const res = await fetch("/api/auth/me");
    if (res.ok) setUser(await res.json());
  };

  useEffect(() => { fetchTasks(); fetchUser(); }, []);

  const refresh = () => fetchTasks();

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    refresh();
  };

  const deleteTask = async (id: string) => {
    if (!confirm("Delete this task?")) return;
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    refresh();
  };

  const filtered = tasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    const matchPriority = filterPriority === "all" || t.priority === filterPriority;
    return matchSearch && matchStatus && matchPriority;
  });

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <Sidebar user={user} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-lg font-bold text-slate-900">My Tasks</h1>
            <p className="text-xs text-slate-400 mt-0.5">{tasks.length} total tasks</p>
          </div>
          <button
            onClick={() => { setEditingTask(null); setOpenModal(true); }}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm shadow-violet-200 cursor-pointer"
          >
            <Plus size={15} strokeWidth={2.5} />
            New Task
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5">

          {/* Filters */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
              />
            </div>

            {/* Status filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 transition cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            {/* Priority filter */}
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 transition cursor-pointer"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Task Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-5 py-3 border-b border-slate-100 bg-slate-50">
              {["Task", "Status", "Priority", "Due Date", "Actions"].map((h) => (
                <p key={h} className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</p>
              ))}
            </div>

            {/* Rows */}
            {loading ? (
              <div className="flex items-center justify-center gap-3 py-16">
                <div className="w-5 h-5 border-[3px] border-violet-200 border-t-violet-600 rounded-full animate-spin" />
                <p className="text-sm text-slate-400">Loading tasks...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl">📭</div>
                <p className="text-sm font-medium text-slate-500">No tasks found</p>
                <p className="text-xs text-slate-400">Try adjusting your filters or create a new task</p>
              </div>
            ) : (
              filtered.map((task, i) => {
                const p = priorityMap[task.priority];
                const s = statusMap[task.status] || statusMap["todo"];
                const overdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "completed";

                return (
                  <div
                    key={task._id}
                    className={`grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-5 py-4 hover:bg-slate-50 transition-colors ${
                      i !== filtered.length - 1 ? "border-b border-slate-100" : ""
                    }`}
                  >
                    {/* Title */}
                    <div>
                      <p className={`text-sm font-semibold ${task.status === "completed" ? "line-through text-slate-400" : "text-slate-800"}`}>
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-xs text-slate-400 mt-0.5 truncate max-w-xs">{task.description}</p>
                      )}
                    </div>

                    {/* Status */}
                    <div>
                      <select
                        value={task.status || "todo"}
                        onChange={(e) => updateStatus(task._id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-400 ${s.cls}`}
                      >
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    {/* Priority */}
                    <div>
                      {p ? (
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${p.cls}`}>
                          {p.label}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </div>

                    {/* Due Date */}
                    <div className={`flex items-center gap-1.5 text-xs font-medium ${overdue ? "text-red-500" : "text-slate-400"}`}>
                      <Calendar size={12} />
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                        : "—"}
                      {overdue && <span className="text-[10px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded-full border border-red-200">Overdue</span>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setEditingTask(task); setOpenModal(true); }}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition cursor-pointer"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => deleteTask(task._id)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {openModal && (
        <TaskModal close={() => setOpenModal(false)} refresh={refresh} editingTask={editingTask} />
      )}
    </div>
  );
}
