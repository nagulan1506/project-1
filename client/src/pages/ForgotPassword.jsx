import React, { useState } from "react";
import { requestPasswordReset } from "../lib/api.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      await requestPasswordReset(email);
      setStatus({ type: "success", text: "Reset link sent to your email" });
    } catch (e) {
      setStatus({ type: "error", text: e.response?.data?.message || "Error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="mb-3 text-center">Forgot Password</h2>
              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <button className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
              {status.text && (
                <div
                  className={`alert mt-3 ${
                    status.type === "success" ? "alert-success" : "alert-danger"
                  }`}
                >
                  {status.text}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
