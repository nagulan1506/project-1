import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { validateToken, resetPassword } from "../lib/api.js";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [valid, setValid] = useState(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function check() {
      try {
        const res = await validateToken(token);
        setValid(res.data.valid);
      } catch {
        setValid(false);
      }
    }
    if (token) check();
  }, [token]);

  async function onSubmit(e) {
    e.preventDefault();
    if (password !== confirm) {
      setStatus({ type: "error", text: "Passwords do not match" });
      return;
    }
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      await resetPassword(token, password);
      setStatus({ type: "success", text: "Password updated successfully" });
    } catch (e) {
      setStatus({ type: "error", text: e.response?.data?.message || "Error" });
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">Missing token</div>
      </div>
    );
  }

  if (valid === null) {
    return (
      <div className="container py-5">
        <div className="text-center">Validating reset link...</div>
      </div>
    );
  }

  if (!valid) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center">
          Reset link invalid or expired
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="mb-3 text-center">Set New Password</h2>
              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label className="form-label">New password</label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm password</label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Re-enter password"
                  />
                </div>
                <button className="btn btn-success w-100" disabled={loading}>
                  {loading ? "Updating..." : "Update Password"}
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
