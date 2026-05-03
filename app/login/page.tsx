"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      localStorage.setItem("isLoggedIn", "true");
      setTimeout(() => {
        router.push("/");
      }, 800);
    }, 1800);
  };

  const handleSocialLogin = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      localStorage.setItem("isLoggedIn", "true");
      setTimeout(() => {
        router.push("/");
      }, 800);
    }, 1500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        .login-root {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          font-family: 'DM Sans', sans-serif;
          background: #050505;
          overflow: hidden;
        }

        .left-panel {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 3rem;
          animation: panelReveal 1.2s cubic-bezier(0.22,1,0.36,1) forwards;
        }

        @keyframes panelReveal {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .left-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 30% 20%, rgba(212,175,55,0.18) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(139,90,43,0.25) 0%, transparent 50%),
            linear-gradient(135deg, #111 0%, #080808 40%, #000 100%);
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(212,175,55,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.05) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: gridDrift 25s linear infinite;
        }

        @keyframes gridDrift {
          from { background-position: 0 0; }
          to   { background-position: 60px 60px; }
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          animation: orbFloat 8s ease-in-out infinite alternate;
          pointer-events: none;
        }
        .orb-1 { width: 350px; height: 350px; top: -80px; right: -60px; background: rgba(212,175,55,0.15); }
        .orb-2 { width: 250px; height: 250px; bottom: 10%; left: -40px; background: rgba(180,130,40,0.12); animation-delay: -3s; animation-duration: 11s; }

        @keyframes orbFloat {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(20px,30px) scale(1.1); }
        }

        .brand-mark {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          animation: fadeUp 0.8s 0.3s both;
        }

        .brand-icon {
          width: 48px; height: 48px;
          border: 1px solid rgba(212,175,55,0.5);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(212,175,55,0.1);
          backdrop-filter: blur(10px);
        }

        .brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 500;
          color: #fdfbf7;
          letter-spacing: 0.08em;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          animation: fadeUp 0.8s 0.5s both;
        }

        .hero-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #d4af37;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
        }
        .hero-eyebrow::before {
          content: '';
          width: 30px; height: 1px;
          background: #d4af37;
          display: block;
        }

        .hero-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.8rem;
          line-height: 1.1;
          color: #fdfbf7;
          font-weight: 300;
          margin-bottom: 1.5rem;
        }
        .hero-headline em {
          font-style: italic;
          color: #d4af37;
        }

        .hero-desc {
          font-size: 0.9rem;
          line-height: 1.8;
          color: rgba(253,251,247,0.6);
          max-width: 360px;
          margin-bottom: 2.5rem;
        }

        .stat-row { display: flex; gap: 2.5rem; }

        .stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.2rem;
          color: #d4af37;
          font-weight: 400;
          line-height: 1;
        }
        .stat-lbl {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: rgba(253,251,247,0.5);
          text-transform: uppercase;
          margin-top: 6px;
        }

        .left-footer {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 16px;
          animation: fadeUp 0.8s 0.7s both;
        }

        .avatar-stack { display: flex; }
        .avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 2px solid #050505;
          margin-right: -12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem;
          font-weight: 600;
          color: #fff;
        }

        .footer-text {
          font-size: 0.8rem;
          color: rgba(253,251,247,0.5);
          margin-left: 20px;
        }
        .footer-text strong { color: #d4af37; font-weight: 600; }

        .right-panel {
          background: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 3rem 4rem;
          position: relative;
          overflow: hidden;
          animation: panelRevealRight 1.2s cubic-bezier(0.22,1,0.36,1) 0.15s both;
        }

        @keyframes panelRevealRight {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .right-panel::before {
          content: 'RS';
          position: absolute;
          top: -40px; right: -20px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 20rem;
          font-weight: 300;
          color: rgba(0,0,0,0.02);
          pointer-events: none;
          line-height: 1;
        }

        .form-header {
          margin-bottom: 2.5rem;
          animation: fadeUp 0.7s 0.5s both;
        }

        .form-welcome {
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #d4af37;
          margin-bottom: 0.8rem;
          font-weight: 600;
        }

        .form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.2rem;
          font-weight: 500;
          color: #050505;
          line-height: 1.1;
          margin-bottom: 0.5rem;
        }

        .form-sub {
          font-size: 0.9rem;
          color: #666;
          font-weight: 400;
        }

        .form-group { margin-bottom: 1.5rem; }
        .form-group:nth-child(1) { animation: fadeUp 0.6s 0.6s both; }
        .form-group:nth-child(2) { animation: fadeUp 0.6s 0.65s both; }
        .form-group:nth-child(3) { animation: fadeUp 0.6s 0.7s both; }

        .form-label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.6rem;
        }

        .form-label {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #555;
          font-weight: 600;
        }

        .input-wrap { position: relative; }

        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #aaa;
          display: flex;
          pointer-events: none;
          transition: color 0.3s;
        }

        .form-input {
          width: 100%;
          height: 52px;
          border: 1.5px solid #eaeaea;
          border-radius: 12px;
          padding: 0 16px 0 48px;
          font-size: 0.95rem;
          font-family: 'DM Sans', sans-serif;
          color: #050505;
          background: #fafafa;
          outline: none;
          transition: all 0.3s;
        }
        .form-input::placeholder { color: #aaa; }
        .form-input:focus {
          border-color: #d4af37;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(212,175,55,0.1);
        }
        .form-input:focus + .input-icon { color: #d4af37; }

        .eye-btn {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #aaa;
          display: flex;
          padding: 0;
          transition: color 0.3s;
        }
        .eye-btn:hover { color: #d4af37; }

        .remember-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 2rem;
          animation: fadeUp 0.6s 0.75s both;
        }

        .custom-check {
          width: 20px; height: 20px;
          border: 2px solid #ddd;
          border-radius: 6px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
          flex-shrink: 0;
          background: #fff;
        }
        .custom-check.checked {
          background: #050505;
          border-color: #050505;
        }
        .custom-check.checked::after {
          content: '';
          width: 10px; height: 5px;
          border-left: 2px solid #fff;
          border-bottom: 2px solid #fff;
          transform: rotate(-45deg) translateY(-1px);
          display: block;
        }

        .remember-label {
          font-size: 0.85rem;
          color: #555;
          cursor: pointer;
          user-select: none;
          font-weight: 500;
        }

        .submit-btn {
          width: 100%;
          height: 56px;
          border: none;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
          animation: fadeUp 0.6s 0.82s both;
          background: #050505;
          color: #d4af37;
        }

        .submit-btn:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(212,175,55,0.2);
          background: #111;
        }
        .submit-btn:active { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.8; cursor: default; }
        .submit-btn.success { background: #1a6b3a; color: #fff; }

        .btn-shimmer {
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent);
          animation: shimmer 2.5s 1.5s infinite;
        }

        @keyframes shimmer {
          0%   { left: -60%; }
          100% { left: 120%; }
        }

        .spinner {
          width: 20px; height: 20px;
          border: 2px solid rgba(212,175,55,0.3);
          border-top-color: #d4af37;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .btn-arrow { transition: transform 0.3s; }
        .submit-btn:hover .btn-arrow { transform: translateX(5px); }

        .divider {
          display: flex;
          align-items: center;
          gap: 16px;
          margin: 2rem 0;
          animation: fadeUp 0.6s 0.85s both;
        }
        .divider-line { flex: 1; height: 1px; background: #eaeaea; }
        .divider-text { font-size: 0.75rem; color: #888; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 500; }

        .social-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          animation: fadeUp 0.6s 0.88s both;
        }

        .social-btn {
          height: 52px;
          border: 1.5px solid #eaeaea;
          border-radius: 12px;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #333;
          cursor: pointer;
          transition: all 0.3s;
        }
        .social-btn:hover {
          border-color: #ccc;
          background: #fafafa;
          transform: translateY(-2px);
        }
        .social-btn:active { transform: scale(0.98); }

        .signup-row {
          text-align: center;
          font-size: 0.9rem;
          color: #666;
          margin-top: 2rem;
          animation: fadeUp 0.6s 0.92s both;
        }
        .signup-link {
          color: #050505;
          font-weight: 600;
          text-decoration: none;
          position: relative;
          transition: color 0.3s;
        }
        .signup-link::after {
          content: '';
          position: absolute;
          width: 100%; height: 1px;
          bottom: -2px; left: 0;
          background: #d4af37;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s ease;
        }
        .signup-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        .signup-link:hover { color: #d4af37; }

        .collapsible-field {
          transition: all 0.4s ease-in-out;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .login-root { grid-template-columns: 1fr; }
          .left-panel { display: none; }
          .right-panel { padding: 2.5rem 2rem; }
        }
      `}</style>

      <div className="login-root">
        <div className="left-panel">
          <div className="left-bg" />
          <div className="grid-overlay" />
          <div className="orb orb-1" />
          <div className="orb orb-2" />

          <div className="brand-mark">
            <div className="brand-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="#d4af37" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <span className="brand-name">Regent Stay</span>
          </div>

          <div className="hero-content">
            <div className="hero-eyebrow">Member Portal</div>
            <h1 className="hero-headline">
              Where luxury<br />meets <em>intimate</em><br />experience.
            </h1>
            <p className="hero-desc">
              Access your curated reservations, exclusive member privileges,
              and handpicked destinations — all in one refined space.
            </p>
            <div className="stat-row">
              {[["87","Properties"],["34","Countries"],["12k+","Members"]].map(([n,l]) => (
                <div key={l}>
                  <div className="stat-num">{n}</div>
                  <div className="stat-lbl">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="left-footer">
            <div className="avatar-stack">
              {[
                { initials:"AM", bg:"linear-gradient(135deg,#d4af37,#8b5a2b)" },
                { initials:"JL", bg:"linear-gradient(135deg,#5b7c5b,#2a4c2a)" },
                { initials:"SK", bg:"linear-gradient(135deg,#5b6a7c,#2a3a4c)" },
              ].map(({ initials, bg }) => (
                <div key={initials} className="avatar" style={{ background: bg }}>
                  {initials}
                </div>
              ))}
            </div>
            <div className="footer-text">
              <strong>12,000+ members</strong> trust us worldwide
            </div>
          </div>
        </div>

        <div className="right-panel">
          <Link
            href="/"
            style={{
              position:"absolute", top:"2.5rem", left:"3rem",
              display:"flex", alignItems:"center", gap:"8px",
              fontSize:"0.85rem", color:"#888", textDecoration:"none",
              letterSpacing:"0.05em", transition:"color 0.3s", fontWeight: 500
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#050505")}
            onMouseLeave={e => (e.currentTarget.style.color = "#888")}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to home
          </Link>

          <div className="form-header">
            <div className="form-welcome">{isSignUp ? "Join Us" : "Welcome back"}</div>
            <h2 className="form-title">{isSignUp ? "Create Account" : "Sign In"}</h2>
            <p className="form-sub">{isSignUp ? "Begin your extraordinary journey today" : "Access your member dashboard"}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div 
              className="collapsible-field" 
              style={{ height: isSignUp ? "88px" : "0px", opacity: isSignUp ? 1 : 0, marginBottom: isSignUp ? "1.5rem" : "0" }}
            >
              <div className="form-label-row">
                <label className="form-label">Full Name</label>
              </div>
              <div className="input-wrap">
                <input
                  className="form-input"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required={isSignUp}
                />
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label className="form-label">Email address</label>
              </div>
              <div className="input-wrap">
                <input
                  className="form-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label className="form-label">Password</label>
                {!isSignUp && (
                  <Link href="#" className="form-label"
                    style={{ color:"#d4af37", textTransform:"none", letterSpacing:0 }}>
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="input-wrap">
                <input
                  className="form-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight:"48px" }}
                  required
                />
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </span>
                <button type="button" className="eye-btn"
                  onClick={() => setShowPassword(p => !p)}>
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.8">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.8">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="remember-row">
                <div
                  className={`custom-check${remember ? " checked" : ""}`}
                  onClick={() => setRemember(r => !r)}
                  style={{ transform: remember ? "scale(0.9)" : "scale(1)" }}
                />
                <span className="remember-label" onClick={() => setRemember(r => !r)}>
                  Remember me for 30 days
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`submit-btn${isSuccess ? " success" : ""}`}
              style={{ marginTop: isSignUp ? "2rem" : "0" }}
            >
              <div className="btn-shimmer" />
              {isLoading ? (
                <div className="spinner" />
              ) : isSuccess ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{isSignUp ? "Account Created" : "Welcome back"}</span>
                </>
              ) : (
                <>
                  <span>{isSignUp ? "Create Account" : "Sign In"}</span>
                  <svg className="btn-arrow" width="18" height="18"
                    viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">or continue with</span>
            <div className="divider-line" />
          </div>

          <div className="social-row">
            <button type="button" className="social-btn" onClick={handleSocialLogin}>
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button type="button" className="social-btn" onClick={handleSocialLogin}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="#050505">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.09 2.31-.86 3.59-.8 1.5.05 2.88.72 3.67 1.9-3.13 1.92-2.6 6.46.29 7.79-.71 1.63-1.63 3.23-2.63 4.28zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              Apple
            </button>
          </div>

          <p className="signup-row">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button 
              type="button" 
              className="signup-link bg-transparent border-none p-0 cursor-pointer"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setName("");
                setEmail("");
                setPassword("");
              }}
            >
              {isSignUp ? "Sign In" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}