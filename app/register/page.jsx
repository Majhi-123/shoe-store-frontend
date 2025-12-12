"use client";

import { useState } from "react";
import api from "../../lib/api";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

export default function RegisterPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      // Send signup request
      const res = await api.post("/auth/signup", form);

      // Automatically login after signup
      const loginRes = await api.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      // Save token
      localStorage.setItem("token", loginRes.data.access_token);

      alert("Account created! Redirecting...");
      window.location.href = "/";
    } catch (err) {
      alert("Signup failed");
      console.error(err);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <Input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <Input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button type="submit">Sign Up</Button>
      </form>
    </div>
  );
}
