import { useState } from "react";
import { auth } from "../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/router";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e: any) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>
      <h1>Login</h1>

      <form onSubmit={login}>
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
          Login
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: 15 }}>{error}</p>
      )}
    </div>
  );
}


<p>
  Don’t have an account? <a href="/signup">Sign Up</a>
</p>
