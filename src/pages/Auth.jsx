import { useEffect, useState } from "react";
import AuthScreen from "../components/dashboard/AuthScreen";
import { getToken, loginDemo, loginWithEmail, registerWithEmail, setToken } from "../lib/api";

export default function Auth() {
  const [authMode, setAuthMode] = useState(() => window.location.pathname === "/signup" ? "register" : "login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if already authenticated
    if (getToken()) {
      window.location.href = "/dashboard";
      return;
    }

    // Check for token in URL (from OAuth redirect)
    const url = new URL(window.location.href);
    const token = url.searchParams.get("token");
    if (token) {
      setToken(token);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.pathname);
      window.location.href = "/dashboard";
    }
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    try {
      if (authMode === "register") {
        await registerWithEmail(authForm.name, authForm.email, authForm.password);
      } else {
        await loginWithEmail(authForm.email, authForm.password);
      }
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDemo() {
    setError("");
    try {
      await loginDemo();
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthScreen
      authMode={authMode}
      authForm={authForm}
      error={error}
      onAuthMode={setAuthMode}
      onAuthForm={setAuthForm}
      onSubmit={handleSubmit}
      onDemo={handleDemo}
    />
  );
}
