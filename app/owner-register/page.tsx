"use client";

import { useState } from "react";
import { supabase } from "../data/lib/supabase";

export default function OwnerRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function registerOwner(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: "owner",
        },
        emailRedirectTo: `${window.location.origin}/owner-login`,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage(
        data.session
          ? "Account created successfully!"
          : "Account created! Please check your email to confirm your account."
      );
    }

    setLoading(false);
  }

  return (
    <main>
      <h1>Restaurant Owner Registration</h1>

      <form onSubmit={registerOwner}>
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Create Owner Account"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}