import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function LoginForm() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      setLoading(true);

      await login(email, password);

      navigate("/dashboard");

    } catch (err) {

      alert("Invalid email or password");

    } finally {

      setLoading(false);

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <input
        className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none"
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="w-full rounded-xl bg-violet-600 py-3 font-semibold text-white hover:bg-violet-500"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>

    </form>

  );

}

export default LoginForm;