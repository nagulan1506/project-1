import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="text-center mb-4">
            <h1 className="fw-bold">Password Reset App</h1>
            <p className="text-muted">Demo flow with email verification</p>
          </div>
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <p className="mb-3">
                Forgot your password? Start the reset process here.
              </p>
              <Link to="/forgot" className="btn btn-primary w-100">
                Go to Forgot Password
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
