import { useState } from "react";
import { createPortal } from "react-dom";

export default function AuthBox({ t }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bv_user")); } catch { return null; }
  });
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  function login(e) {
    e.preventDefault();
    if (!name.trim()) return setErr("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Please enter a valid email.");
    const u = { name: name.trim(), email: email.trim() };
    localStorage.setItem("bv_user", JSON.stringify(u));
    setUser(u); setOpen(false); setErr("");
  }
  function logout() {
    localStorage.removeItem("bv_user");
    setUser(null);
  }

  return (
    <>
      {user ? (
        <>
          <span style={{ fontWeight: 700 }}>{t.hello}, {user.name}</span>
          <button type="button" className="button secondary" onClick={logout}>{t.logout}</button>
        </>
      ) : (
        <button type="button" className="button" onClick={() => setOpen(true)}>{t.login}</button>
      )}

      {open && createPortal(
        <div className="overlay" onClick={() => setOpen(false)}>
          <section
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
          >
            <h2 id="login-title">{t.login}</h2>
            <form onSubmit={login}>
              <label>Name
                <input style={{ width: "100%", margin: "6px 0 12px" }} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
              </label>
              <label>Email
                <input style={{ width: "100%", margin: "6px 0 12px" }} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
              {err && <p role="alert" style={{ color: "#d83a3a" }}>{err}</p>}
              <div className="actions">
                <button type="submit" className="button">{t.login}</button>
                <button type="button" className="button secondary" onClick={() => setOpen(false)}>Cancel</button>
              </div>
            </form>
            <p className="muted" style={{ fontSize: 12 }}>
              Demo login: your name and email stay only in this browser. There is no password and no real account yet.
            </p>
          </section>
        </div>,
        document.querySelector(".tourism") || document.body
      )}
    </>
  );
}
