"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Temporary Login
    if (email === "admin@gmail.com" && password === "123456") {
      router.push("/");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#09090f] via-[#111827] to-[#1a1038] flex items-center justify-center p-6">

      <div className="w-full max-w-md rounded-3xl bg-[#111827]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl p-8">

        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
            <Sparkles className="text-white h-8 w-8"/>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-white">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          Login to CareerAI Dashboard
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div className="relative">

            <Mail className="absolute left-4 top-4 text-gray-400 h-5"/>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:border-purple-500"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

          </div>

          <div className="relative">

            <Lock className="absolute left-4 top-4 text-gray-400 h-5"/>

            <input
              type={show ? "text":"password"}
              placeholder="Password"
              className="w-full bg-[#1f2937] border border-gray-700 rounded-xl py-3 pl-12 pr-12 text-white outline-none focus:border-purple-500"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={()=>setShow(!show)}
              className="absolute right-4 top-4 text-gray-400"
            >
              {show ? <EyeOff size={20}/> : <Eye size={20}/>}
            </button>

          </div>

          <div className="flex justify-between text-sm">

            <label className="flex items-center gap-2 text-gray-400">

              <input type="checkbox"/>

              Remember Me

            </label>

            <Link
              href="/forgot-password"
              className="text-purple-400 hover:text-purple-300"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition"
          >
            Login
          </button>

        </form>

        <div className="my-6 flex items-center gap-4">

          <hr className="flex-1 border-gray-700"/>

          <span className="text-gray-500 text-sm">
            OR
          </span>

          <hr className="flex-1 border-gray-700"/>

        </div>

        <button className="w-full bg-white text-black rounded-xl py-3 font-semibold hover:bg-gray-200 transition">
          Continue with Google
        </button>

        <p className="text-center text-gray-400 mt-6">

          Don't have an account?

          <Link
            href="/register"
            className="text-purple-400 ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}