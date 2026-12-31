"use client";

import { useState } from "react";
import { signUp } from "@/lib/services/auth-service";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const result = await signUp(
      email,
      password
    );

    if (result) {
      alert("Account created successfully!");
    } else {
      alert("Failed to create account.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 rounded-3xl shadow-md w-96 max-w-[92vw]"
      >
        <h1 className="text-2xl font-bold mb-6">
          Create your AI CRM account
        </h1>
        <p className="text-sm text-gray-600 mb-6">Track customers, notes and AI follow-ups in one simple dashboard.</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border p-2 mb-4 rounded"
        />

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white p-2 rounded"
        >
          Sign Up
        </button>
        <p className="text-sm text-gray-600 mt-4 text-center">Already have an account? <a href="/login" className="text-emerald-700 font-medium">Login</a></p>
      </form>
    </div>
  );
}