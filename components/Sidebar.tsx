// "use client";

// import { useRouter } from "next/navigation";

// export default function Sidebar() {
//   const router = useRouter();

//   const logout = async () => {
//     await fetch("/api/auth/logout", { method: "POST" });
//     router.push("/login");
//   };

//   return (
//     <div className="w-64 bg-gray-900 text-white flex flex-col justify-between p-4">
//       {/* Top */}
//       <div>
//         <h1 className="text-xl font-bold">Task Manager</h1>
//         <p className="text-sm text-gray-300 mt-2">
//           Welcome 👋
//         </p>
//       </div>

//       {/* Bottom */}
//       <button
//         onClick={logout}
//         className="bg-red-500 py-2 rounded"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }


// "use client";

// import { useRouter } from "next/navigation";
// import { LogOut, CheckSquare } from "lucide-react";

// export default function Sidebar({ user }: any) {
//   const router = useRouter();

//   const logout = async () => {
//     await fetch("/api/auth/logout", { method: "POST" });
//     router.push("/login");
//   };

//   return (
//     <div className="w-64 h-screen bg-white border-r flex flex-col justify-between p-5">
//       {/* Top */}
//       <div>
//         <div className="flex items-center gap-2 mb-6">
//           <CheckSquare className="text-black" />
//           <h1 className="text-lg font-bold">Task Management System</h1>
//         </div>

//         <p className="text-sm text-gray-500">
//           {user?.name || "User"}
//         </p>


//       </div>

//       {/* Bottom */}
//       <button
//         onClick={logout}
//         className="flex items-center gap-2 text-red-500 hover:text-red-600"
//       >
//         <LogOut size={18} />
//         Logout
//       </button>
//     </div>
//   );
// }





"use client";

import { useRouter, usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, CheckSquare } from "lucide-react";

export default function Sidebar({ user }: any) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const navItem = (href: string, label: string, Icon: any) => {
    const active = pathname === href;

    return (
      <button
        onClick={() => router.push(href)}
        className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg transition
          ${
            active
              ? "bg-red-900 text-white"
              : "text-red-400 hover:bg-gray-800 hover:text-white"
          }`}
      >
        <Icon size={18} />
        <span className="text-sm font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col justify-between p-4">
      
      {/* Top Section */}
      <div>
        {/* Logo */}
        <h1 className="text-xl font-bold mb-6 tracking-tight">
          Task Management System
        </h1>

        {/* Navigation */}
        <div className="space-y-1">
          {navItem("/dashboard", "Dashboard", LayoutDashboard)}
          {navItem("/dashboard/tasks", "My Tasks", CheckSquare)}
          
        </div>
      </div>

      {/* Bottom Section */}
      <div className="space-y-4">
        
        {/* User Info */}
        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-800">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-semibold">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-medium">
              {user?.name || "User"}
            </span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition cursor-pointer hover:bg-gray-800 transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}











// "use client";

// import { useRouter, usePathname } from "next/navigation";
// import { LogOut, LayoutDashboard, CheckSquare } from "lucide-react";

// export default function Sidebar({ user }: any) {
//   const router = useRouter();
//   const pathname = usePathname();

//   const navItem = (href: string, label: string, Icon: any) => {
//     const active = pathname === href;

//     return (
//       <button
//         onClick={() => router.push(href)}
//         className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all
//           ${
//             active
//               ? "bg-white text-gray-900 shadow-sm"
//               : "text-gray-400 hover:bg-gray-800 hover:text-white"
//           }`}
//       >
//         <Icon size={18} />
//         {label}
//       </button>
//     );
//   };

//   const handleLogout = async () => {
//     await fetch("/api/auth/logout", { method: "POST" });
//     router.push("/login");
//   };

//   return (
//     <div className="w-64 h-screen bg-gray-900 flex flex-col justify-between p-5">
      
//       {/* Top */}
//       <div>
//         <h1 className="text-lg font-semibold text-white mb-8">
//           Task Manager
//         </h1>

//         <div className="space-y-2">
//           {navItem("/dashboard", "Dashboard", LayoutDashboard)}
//           {navItem("/dashboard/tasks", "My Tasks", CheckSquare)}
//         </div>
//       </div>

//       {/* Bottom */}
//       <div className="space-y-4">
//         <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-xl">
//           <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-700 text-white font-semibold">
//             {user?.name?.charAt(0)?.toUpperCase() || "U"}
//           </div>

//           <div className="text-sm text-white">
//             {user?.name || "User"}
//           </div>
//         </div>

//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition"
//         >
//           <LogOut size={16} />
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }