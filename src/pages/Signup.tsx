import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/useApp";

export default function Signup() {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get("next") || "/explore";

  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    setUser({ name: name.trim() || email.split("@")[0] });
    navigate(next);
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-brand-50 px-6 py-10">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm">
        <Link to="/explore" className="text-sm text-slate-500 hover:underline">
          ← Keep browsing as guest
        </Link>
        <h1 className="mt-4 text-2xl font-bold">
          {mode === "signup" ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          You only need an account to save, contact or apply. We ask for the
          minimum details.
        </p>

        <form onSubmit={submit} className="mt-5 space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                First name (optional)
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="pw" className="text-sm font-medium">
              Password
            </label>
            <input
              id="pw"
              type="password"
              required
              minLength={6}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <button className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white hover:bg-brand-700">
            {mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          className="mt-4 w-full text-center text-sm text-brand-700 underline"
        >
          {mode === "signup"
            ? "I already have an account"
            : "Create a new account"}
        </button>
        <p className="mt-4 text-center text-xs text-slate-400">
          Prototype: nothing is sent anywhere. Details stay in your browser.
        </p>
      </div>
    </div>
  );
}
