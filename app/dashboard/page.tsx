"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskColumn from "@/components/TaskColumn";
import TaskModal from "@/components/TaskModal";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);

  const fetchTasks = async () => {
    setLoading(true);
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const fetchUser = async () => {
    const res = await fetch("/api/auth/me");
    if (res.ok) {
      const data = await res.json();
      setUser(data);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUser();
  }, []);

  const refresh = () => fetchTasks();
  const filterByStatus = (status: string) => tasks.filter((t) => t.status === status);

  const todo = filterByStatus("todo");
  const inProgress = filterByStatus("in-progress");
  const completed = filterByStatus("completed");

  return (
    // <div className="flex h-screen bg-gray-100 overflow-hidden">
    <div className="flex h-screen bg-gray-100">
      <Sidebar user={user} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        {/* <div className="bg-white border-b px-8 py-5 flex items-center justify-between"> */}
        <div className="bg-white px-8 py-5 flex items-center justify-between border-b">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Welcome back, {user?.name || "there"} 👋
            </p>
          </div>
          <button
            onClick={() => { setEditingTask(null); setOpenModal(true); }}
            // className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
            className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            + New Task
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-6 px-8 py-4 mb-4">
          <div className="bg-white rounded-xl px-5 py-4 border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-lg">
              {todo.length}
            </div>
            <div>
              <p className="text-xs text-gray-400">To Do</p>
              <p className="text-sm font-semibold text-gray-700">Pending tasks</p>
            </div>
          </div>
          <div className="bg-white rounded-xl px-5 py-4 border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 font-bold text-lg">
              {inProgress.length}
            </div>
            <div>
              <p className="text-xs text-gray-400">In Progress</p>
              <p className="text-sm font-semibold text-gray-700">Active tasks</p>
            </div>
          </div>
          <div className="bg-white rounded-xl px-5 py-4 border flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-500 font-bold text-lg">
              {completed.length}
            </div>
            <div>
              <p className="text-xs text-gray-400">Completed</p>
              <p className="text-sm font-semibold text-gray-700">Done tasks</p>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 pt-2">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-400 text-sm">Loading tasks...</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-5">
              <TaskColumn
                title="To Do"
                tasks={todo}
                refresh={refresh}
                setEditingTask={setEditingTask}
                setOpenModal={setOpenModal}
              />
              <TaskColumn
                title="In Progress"
                tasks={inProgress}
                refresh={refresh}
                setEditingTask={setEditingTask}
                setOpenModal={setOpenModal}
              />
              <TaskColumn
                title="Completed"
                tasks={completed}
                refresh={refresh}
                setEditingTask={setEditingTask}
                setOpenModal={setOpenModal}
              />
            </div>
          )}
        </div>
      </div>

      {openModal && (
        <TaskModal
          close={() => setOpenModal(false)}
          refresh={refresh}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}
