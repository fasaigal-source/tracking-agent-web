import { useState } from "react";
import { auth } from "../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/router";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const signup = async (e: any) => {
    e.preventDefault();
    setError("");

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/dashboard"); // Redirect after signup
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>
      <h1>Create Account</h1>

      <form onSubmit={signup}>
        <input
          type="email"
          placeholder="Email"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          style={{ width: "100%", padding: 10, background: "black", color: "white" }}
        >
          Sign Up
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: 15 }}>{error}</p>
      )}
    </div>
  );
}

<p>
  Already have an account? <a href="/login">Login</a>
</p>
