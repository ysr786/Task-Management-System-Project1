"use client";

import { useEffect, useState } from "react";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <div className="space-y-2">
        {tasks.map((task: any) => (
          <div key={task._id} className="p-3 bg-gray-100 rounded">
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
}