import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/useAuth";
import { getApiErrorMessage } from "../services/api";

function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate(location.state?.from?.pathname || "/profile", { replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to log in. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  if (user) return <Navigate to="/profile" replace />;

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#fffaf4] px-4 py-10 sm:px-6 sm:py-14">
      <section className="w-full max-w-md rounded-2xl border border-orange-100 bg-white p-5 shadow-lg sm:rounded-3xl sm:p-9">
        <div className="mb-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
            <LogIn size={25} aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-3xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-2 text-sm text-gray-500">Log in to manage your Bhajan Club bookings.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(changeEvent) => setEmail(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(changeEvent) => setPassword(changeEvent.target.value)}
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>
          {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-orange-600 px-5 py-3.5 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
          >
            {submitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          New to Bhajan Club?{" "}
          <Link to="/signup" className="font-semibold text-orange-700 hover:text-orange-800">
            Create an account
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Login;