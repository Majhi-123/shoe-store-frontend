// "use client";

// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <nav className="flex items-center justify-between px-6 py-4 bg-zinc-900 text-white">
//       <Link href="/" className="text-xl font-semibold">
//         ShoeStore
//       </Link>
      
      
//       <div className="flex gap-6">
//         <Link href="/">Home</Link>
//         <Link href="/cart">Cart</Link>
//         <Link href="/login">Login</Link>
//         <Link href="/register">Register</Link>
//         <Link href="/admin">Admin</Link>
//       </div>
//     </nav>
//   );
// }



// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function Navbar() {
//   const [user, setUser] = useState(null);
//   const [isClient, setIsClient] = useState(false); // ⭐ important

//   useEffect(() => {
//     setIsClient(true); // ⭐ tell React this is client-side

//     const token = localStorage.getItem("token");
//     const userData = localStorage.getItem("user");

//     if (token && userData) {
//       setUser(JSON.parse(userData));
//     }
//   }, []);

//   if (!isClient) return null; // ⭐ prevents hydration errors & dark screen

//   function logout() {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     window.location.href = "/login";
//   }

//   return (
//     <nav className="flex items-center justify-between px-6 py-4 bg-zinc-900 text-white">
//       <Link href="/" className="text-xl font-semibold">
//         ShoeStore
//       </Link>

//       <div className="flex gap-6 items-center">
//         <Link href="/">Home</Link>
//         <Link href="/cart">Cart</Link>

//         {!user && (
//           <>
//             <Link href="/login">Login</Link>
//             <Link href="/register">Register</Link>
//           </>
//         )}

//         {user && (
//           <>
//             <span className="font-medium">Hi, {user.name}</span>

//             <button className="px-3 py-1 bg-red-600 rounded" onClick={logout}>
//               Logout
//             </button>

//             {user.role === "ADMIN" && <Link href="/admin">Admin</Link>}
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }


"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    try {
      const token = localStorage.getItem("token");
      const userData = localStorage.getItem("user");
      // const token = sessionStorage.getItem("token");
      // const userData = sessionStorage.getItem("user");

      if (token && userData) {
        const parsed = JSON.parse(userData);
        if (parsed && typeof parsed === "object") {
          setUser(parsed);
        }
      }
    } catch (err) {
      console.error("❌ Failed to parse saved user:", err);
      localStorage.removeItem("user"); // remove corrupted value
    }
  }, []);

  if (!isClient) return null;

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // sessionStorage.removeItem("token");
    // sessionStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-zinc-900 text-white">
      <Link href="/" className="text-xl font-semibold">
        ShoeStore
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>
        <Link href="/cart">Cart</Link>

        {!user && (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}

        {user && (
          <>
            <span className="font-medium">Hi, {user.name}</span>
            <Link href="/profile">Profile</Link>
            <button className="px-3 py-1 bg-red-600 rounded" onClick={logout}>
              Logout
            </button>

            {user.role === "ADMIN" && <Link href="/admin">Admin</Link>}
          </>
        )}
      </div>
    </nav>
  );
}
