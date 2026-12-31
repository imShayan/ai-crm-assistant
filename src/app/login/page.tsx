"use client";

import { useState } from "react";
import { signIn } from "@/lib/services/auth-service";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await signIn(email, password);

    if (result) {
      router.replace("/"); // Redirect to dashboard on successful login
      alert("Login successful");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-3xl shadow-md w-96 max-w-[92vw]"
      >
        <h1 className="text-2xl font-bold mb-2">AI CRM Assistant</h1>
        <p className="text-sm text-gray-600 mb-6">
          Track customers and notes, generate AI summaries and follow-up
          recommendations. Sign in to view the demo dashboard.
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 mb-4 rounded"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white p-2 rounded"
        >
          Login
        </button>
        <p className="text-sm text-gray-600 mt-4 text-center">
          New here?{" "}
          <a href="/signup" className="text-green-700 font-medium">
            Create an account
          </a>
        </p>
      </form>
    </div>
  );
}
