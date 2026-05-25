import React, { useState, useEffect } from "react";

/* =========================
   STORAGE KEYS
========================= */

const STUDENTS_KEY = "students";
const SESSION_KEY = "student_session";

/* =========================
   STORAGE FUNCTIONS
========================= */

function getStudents() {
  return JSON.parse(localStorage.getItem(STUDENTS_KEY)) || [];
}

function saveStudents(students) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

function saveSession(student) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(student));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* =========================
   SIGNUP COMPONENT
========================= */

function Signup({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    Suc: "",
    Group: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const students = getStudents();
    const studentExists = students.find((s) => s.email === form.email);

    if (studentExists) {
      setError("This email is already registered.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: form.name,
      Suc: form.Suc,
      Group: form.Group,
      email: form.email,
      password: form.password,
    };

    saveStudents([...students, newStudent]);
    setPage("login");
  }

  return (
    <div className="container">
      <div className="box">
        <div className="scroll-wrapper">
          <div style={{ color: "black", fontWeight: "bold" }} className="scroll-text">
            Welcome To Student Management System
          </div>
        </div>

        <h1>Student Signup</h1>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="Suc"
            placeholder="Enter Suc"
            value={form.Suc}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="Group"
            placeholder="Enter Group"
            value={form.Group}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password (min 6 chars)"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Signup</button>
        </form>

        <p>
          Already have an account?{" "}
          <span onClick={() => setPage("login")}>Login</span>
        </p>
      </div>
    </div>
  );
}

/* =========================
   LOGIN COMPONENT
========================= */

function Login({ setPage, setStudent, successMessage }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const students = getStudents();
    const foundStudent = students.find(
      (s) => s.email === form.email && s.password === form.password
    );

    if (!foundStudent) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    saveSession(foundStudent);
    setStudent(foundStudent);
    setPage("dashboard");
  }

  return (
    <div className="container">
      <div className="box">
        <div className="scroll-wrapper">
          <div style={{ color: "black", fontWeight: "bold" }} className="scroll-text">
            Welcome To Student Management System
          </div>
        </div>

        <h1>Student Login</h1>

        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>

        <p className="forgot">
          <span onClick={() => setPage("forgotPassword")}>Forgot Password?</span>
        </p>

        <p>
          Don't have an account?{" "}
          <span onClick={() => setPage("signup")}>Signup</span>
        </p>
      </div>
    </div>
  );
}

/* =========================
   FORGOT PASSWORD COMPONENT
========================= */

function ForgotPassword({ setPage, onPasswordReset }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleEmailSubmit(event) {
    event.preventDefault();
    setError("");

    const students = getStudents();
    const found = students.find((s) => s.email === email);

    if (!found) {
      setError("No account found with this email address.");
      return;
    }

    setStep(2);
  }

  function handlePasswordReset(event) {
    event.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const students = getStudents();
    const updatedStudents = students.map((s) =>
      s.email === email ? { ...s, password: newPassword } : s
    );

    saveStudents(updatedStudents);
    onPasswordReset();
    setPage("login");
  }

  return (
    <div className="container">
      <div className="box">
        <div className="scroll-wrapper">
          <div style={{ color: "black", fontWeight: "bold" }} className="scroll-text">
            Account Recovery
          </div>
        </div>

        <h1>Forgot Password</h1>

        <div className="step-indicator">
          <div className={`step-dot ${step >= 1 ? "active" : ""}`} />
          <div className="step-line" />
          <div className={`step-dot ${step >= 2 ? "active" : ""}`} />
        </div>
        <p className="step-label">
          Step {step} of 2 — {step === 1 ? "Verify Email" : "Set New Password"}
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        {step === 1 && (
          <form onSubmit={handleEmailSubmit}>
            <p className="hint-text">
              Enter your registered email address to continue.
            </p>
            <input
              type="email"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Continue</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handlePasswordReset}>
            <p className="hint-text">
              Resetting password for: <strong>{email}</strong>
            </p>
            <input
              type="password"
              placeholder="Enter New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit">Reset Password</button>
          </form>
        )}

        <p className="forgot" style={{ marginTop: "14px" }}>
          <span
            onClick={() => {
              if (step === 2) {
                setStep(1);
                setError("");
              } else {
                setPage("login");
              }
            }}
          >
            {step === 2 ? "← Back" : "Back to Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

/* =========================
   DASHBOARD COMPONENT
========================= */

function Dashboard({ student, logout }) {
  return (
    <div className="container">
      <div className="box">
        <div className="scroll-wrapper">
          <div style={{ color: "black", fontWeight: "bold" }} className="scroll-text">
            Welcome {student.name}!
            </div>
        </div>

        <div className="avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>

        <h1>Student Dashboard</h1>
        <h2>Hello, {student.name}</h2>

        <div className="info-card">
          <div className="info-row">
            <span className="info-label">Suc</span>
            <span className="info-value">{student.Suc}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Group</span>
            <span className="info-value">{student.Group}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email</span>
            <span className="info-value">{student.email}</span>
          </div>
        </div>

        <button onClick={logout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}

/* =========================
   MAIN APP COMPONENT
========================= */

export default function App() {
  const [page, setPage] = useState("signup");
  const [student, setStudent] = useState(null);
  const [resetSuccessMessage, setResetSuccessMessage] = useState("");

  useEffect(() => {
    const session = getSession();
    if (session) {
      setStudent(session);
      setPage("dashboard");
    }
  }, []);

  function logout() {
    clearSession();
    setStudent(null);
    setResetSuccessMessage("");
    setPage("login");
  }

  function handlePasswordReset() {
    setResetSuccessMessage("Password reset successfully! Please log in.");
  }

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: linear-gradient(135deg, #ece5eb, #6a11cb);
        overflow-y: auto;
      }

      .container {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        min-height: 100vh;
        padding: 60px 16px;
      }

      .box {
        width: 350px;
        background: white;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 0 15px rgba(0,0,0,1.5);
        text-align: center;
        color: black;
      }

      h1 {
        margin-bottom: 20px;
        font-size: 22px;
      }

      h2 {
        margin-bottom: 16px;
        font-size: 17px;
        color: #444;
      }

      input {
        width: 100%;
        padding: 12px;
        margin-top: 10px;
        border: 1px solid #ccc;
        border-radius: 5px;
        box-sizing: border-box;
        font-size: 15px;
      }

      input:focus {
        outline: none;
        border-color: #6a11cb;
      }

      button {
        width: 100%;
        padding: 12px;
        margin-top: 15px;
        border: none;
        background: blue;
        color: white;
        border-radius: 5px;
        cursor: pointer;
        font-size: 15px;
        transition: 0.3s;
      }

      button:hover {
        background: darkblue;
        transform: scale(1.02);
      }

      .btn-logout {
        background: #e53e3e;
        margin-top: 18px;
      }

      .btn-logout:hover {
        background: #c53030;
      }

      span {
        color: blue;
        cursor: pointer;
        font-weight: bold;
      }

      span:hover {
        text-decoration: underline;
      }

      .forgot {
        margin-top: 12px;
        font-size: 14px;
      }

      .alert {
        padding: 10px 13px;
        border-radius: 6px;
        font-size: 13px;
        margin-top: 12px;
        text-align: left;
        font-weight: 500;
      }

      .alert-error {
        background: #fff5f5;
        color: #c53030;
        border: 1px solid #feb2b2;
      }

      .alert-success {
        background: #f0fff4;
        color: #276749;
        border: 1px solid #9ae6b4;
      }

      .hint-text {
        font-size: 13px;
        color: #666;
        margin-top: 6px;
        margin-bottom: 4px;
        text-align: left;
      }

      .step-indicator {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        margin: 6px auto 4px;
        width: 80px;
      }

      .step-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #ddd;
        transition: background 0.3s;
        flex-shrink: 0;
      }

      .step-dot.active {
        background: blue;
      }

      .step-line {
        flex: 1;
        height: 2px;
        background: #ddd;
        margin: 0 4px;
      }

      .step-label {
        font-size: 12px;
        color: #888;
        margin-bottom: 10px;
      }

      .avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #ede9fe;
        color: #6a11cb;
        font-size: 24px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 14px;
      }

      .info-card {
        background: #f8f7ff;
        border-radius: 8px;
        padding: 12px 16px;
        margin-top: 8px;
        text-align: left;
      }

      .info-row {
        display: flex;
        justify-content: space-between;
        padding: 7px 0;
        border-bottom: 1px solid #ece8f8;
        font-size: 14px;
      }

      .info-row:last-child {
        border-bottom: none;
      }

      .info-label {
        color: #777;
      }

      .info-value {
        font-weight: 600;
        color: #111;
        word-break: break-all;
        text-align: right;
        max-width: 60%;
      }

      .scroll-wrapper {
        width: 100%;
        overflow: hidden;
        margin-bottom: 15px;
      }

      .scroll-text {
        display: inline-block;
        white-space: nowrap;
        color: blue;
        font-weight: bold;
        animation: scroll-left 10s linear infinite;
      }

      @keyframes scroll-left {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }

      p {
        margin-top: 14px;
        font-size: 14px;
        color: #555;
      }

      @media (max-width: 400px) {
        .box { width: 90%; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  if (page === "signup") {
    return <Signup setPage={setPage} />;
  }

  if (page === "login") {
    return (
      <Login
        setPage={setPage}
        setStudent={setStudent}
        successMessage={resetSuccessMessage}
      />
    );
  }

  if (page === "forgotPassword") {
    return (
      <ForgotPassword
        setPage={setPage}
        onPasswordReset={handlePasswordReset}
      />
    );
  }

  return <Dashboard student={student} logout={logout} />;
}
