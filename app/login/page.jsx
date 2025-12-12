// "use client";

// import { useState } from "react";
// import api from "../../lib/api";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async () => {
//     setError("");

//     try {
//       const res = await api.post("/auth/login", {
//         email,
//         password,
//       });

//       // Save token in browser
//       localStorage.setItem("token", res.data.access_token);

//       // Redirect to home
//       window.location.href = "/";
//     } catch (err) {
//       setError("Invalid email or password");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
//       <h1 className="text-2xl font-bold mb-4">Login</h1>

//       {error && <p className="text-red-600 mb-3">{error}</p>}

//       <Input
//         placeholder="Email"
//         className="mb-3"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <Input
//         placeholder="Password"
//         type="password"
//         className="mb-3"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <Button className="w-full" onClick={handleLogin}>
//         Login
//       </Button>
//     </div>
//   );
// }



// "use client";

// import { useState } from "react";
// import api from "../../lib/api";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async () => {
//     setError("");

//     try {
//       const res = await api.post("/auth/login", {
//         email,
//         password,
//       });

//       // ⭐ Save token
//       localStorage.setItem("token", res.data.access_token);

//       // ⭐ Save user details ALSO — this fixes navbar issue!
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       // Redirect to home
//       window.location.href = "/";
//     } catch (err) {
//       setError("Invalid email or password");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
//       <h1 className="text-2xl font-bold mb-4">Login</h1>

//       {error && <p className="text-red-600 mb-3">{error}</p>}

//       <Input
//         placeholder="Email"
//         className="mb-3"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <Input
//         placeholder="Password"
//         type="password"
//         className="mb-3"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <Button className="w-full" onClick={handleLogin}>
//         Login
//       </Button>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import api from "../../lib/api";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    try {
      // 🔥 1. Log in
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access_token);
      //sessionStorage.setItem("token", res.data.access_token);
      
      // 🔥 2. Fetch profile (so we store proper user JSON)
      const profile = await api.get("/user/me");
      //sessionStorage.setItem("user", JSON.stringify(res.data.user));

      localStorage.setItem("user", JSON.stringify(profile.data));

      window.location.href = "/";
    } catch (err) {
      setError("Invalid email or password");
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      {error && <p className="text-red-600 mb-3">{error}</p>}

      <Input
        placeholder="Email"
        className="mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        placeholder="Password"
        type="password"
        className="mb-3"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button className="w-full" onClick={handleLogin}>
        Login
      </Button>
    </div>
  );
}
