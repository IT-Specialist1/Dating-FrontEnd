import React, { useEffect, useMemo, useState } from "react";
import "./styles.css"; 
/* ===========================
   Inline SVG icons
   =========================== */
const IconHeart = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.1 21.35l-1.1-1.02C5.14 15.24 2 12.35 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41.81 4.5 2.09C12.59 4.81 14.26 4 16 4 18.5 4 20.5 6 20.5 8.5c0 3.85-3.14 6.74-8.99 11.83l-1.41 1.02z"/>
  </svg>
);

const IconUser = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-4.33 0-8 2.17-8 5v2h16v-2c0-2.83-3.67-5-8-5z"/>
  </svg>
);

const IconSparkles = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M11 2l1.5 4.5L17 8l-4.5 1.5L11 14l-1.5-4.5L5 8l4.5-1.5L11 2zm7 9l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM4 13l.75 2.25L7 16l-2.25.75L4 19l-.75-2.25L1 16l2.25-.75L4 13z"/>
  </svg>
);

const IconCamera = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20 5h-3.586l-1.707-1.707A.996.996 0 0 0 14 3H10a.996.996 0 0 0-.707.293L7.586 5H4c-1.103 0-2 .897-2 2v11c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V7c0-1.103-.897-2-2-2zm-8 13c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z"/>
  </svg>
);

const IconSettings = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.14,12.94a7.906,7.906,0,0,0,.06-1l2.11-1.65a.5.5,0,0,0,.12-.65l-2-3.46a.5.5,0,0,0-.6-.22L16.9,5.35a8.1,8.1,0,0,0-1.73-1l-.26-2.57A.5.5,0,0,0,14.43,1H9.57a.5.5,0,0,0-.49.41L8.82,4A8.1,8.1,0,0,0,7.09,5l-2.94-.52a.5.5,0,0,0-.6.22l-2,3.46a.5.5,0,0,0,.12.65L3.78,10a8.006,8.006,0,0,0-.06,1l-2.11,1.65a.5.5,0,0,0-.12.65l2,3.46a.5.5,0,0,0,.6.22L7.1,18.65a8.1,8.1,0,0,0,1.73,1l.26,2.57a.5.5,0,0,0,.49.41h4.86a.5.5,0,0,0,.49-.41l.26-2.57a8.1,8.1,0,0,0,1.73-1l2.94.52a.5.5,0,0,0,.6-.22l2-3.46a.5.5,0,0,0-.12-.65ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16Z"/>
  </svg>
);

const IconLogout = (props) => (
  <svg width={props.size || 20} height={props.size || 20} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16 13v-2H7V8l-5 4 5 4v-3h9zM20 3h-8v2h8v14h-8v2h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/>
  </svg>
);

/* ===========================
   Utilities and mock persistence
   =========================== */
const STORAGE_KEY = "dating_app_user";

function loadUser() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function calculateAge(dobStr) {
  if (!dobStr) return null;
  const dob = new Date(dobStr);
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
  return age;
}

/* ===========================
   Components
   =========================== */

function Navbar({ user, onNavigate, onLogout }) {
  return (
    <nav className="nav">
      <div className="brand">
        <IconHeart size={24} />
        <span>PulseMatch</span>
      </div>
      <div className="nav-actions">
        {!user && (
          <>
            <button className="btn ghost" onClick={() => onNavigate("landing")}>Home</button>
            <button className="btn primary" onClick={() => onNavigate("auth")}>Get Started</button>
          </>
        )}
        {user && (
          <>
            <button className="btn ghost" onClick={() => onNavigate("dashboard")}>Dashboard</button>
            <button className="btn ghost" onClick={() => onNavigate("profile")}>My Profile</button>
            <button className="btn ghost" onClick={() => onNavigate("preferences")}>Preferences</button>
            <button className="btn danger" onClick={onLogout}><IconLogout /> Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

function Landing({ onGetStarted }) {
  return (
    <section className="landing">
      <div className="hero-card">
        <div className="hero-icons">
          <IconSparkles size={28} />
          <IconHeart size={28} />
          <IconUser size={28} />
        </div>
        <h1>Find your people, your pace, your pulse.</h1>
        <p>
          PulseMatch is a safe, simple place for adults to connect with intention—whether you’re
          looking for dating, a relationship, or casual connections. Build a rich profile, set your
          preferences, and meet matches that feel like you.
        </p>
        <div className="hero-cta">
          <button className="btn primary lg" onClick={onGetStarted}>Get Started</button>
          <span className="sub">
            No swipes without substance—share who you are and what you want.
          </span>
        </div>
      </div>
      <div className="features">
        <Feature icon={<IconUser />} title="Authentic profiles" desc="Craft a profile that reflects your real vibe." />
        <Feature icon={<IconSettings />} title="Clear preferences" desc="State your intent and match with purpose." />
        <Feature icon={<IconCamera />} title="Photo friendly" desc="Add a profile picture with instant preview." />
      </div>
    </section>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="feature">
      <div className="feature-icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function Auth({ onAuthenticated }) {
  const [mode, setMode] = useState("register"); // 'register' or 'signin'
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
  });
  const [error, setError] = useState("");

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function handleRegister(e) {
    e.preventDefault();
    setError("");
    const age = calculateAge(form.dob);
    if (!form.name || !form.email || !form.password || !form.dob) {
      return setError("Please fill all fields.");
    }
    if (age === null || age < 18) {
      return setError("You must be 18+ to use this app.");
    }
    const newUser = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password, // demo only; never store plain text in production
      dob: form.dob,
      profile: {
        bio: "",
        photoDataUrl: "",
        location: "",
      },
      preferences: {
        intent: "",
        interests: [],
        lookingFor: [],
        ageRange: [18, 65],
      },
    };
    saveUser(newUser);
    onAuthenticated(newUser);
  }

  function handleSignIn(e) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      return setError("Enter your email and password.");
    }
    const saved = loadUser();
    if (!saved) {
      return setError("No account found. Please register first.");
    }
    if (saved.email !== form.email.trim().toLowerCase() || saved.password !== form.password) {
      return setError("Invalid email or password.");
    }
    const age = calculateAge(saved.dob);
    if (age === null || age < 18) {
      return setError("Account is not eligible (must be 18+).");
    }
    onAuthenticated(saved);
  }

  return (
    <section className="auth">
      <div className="auth-card">
        <div className="auth-header">
          <h2>{mode === "register" ? "Create your account" : "Welcome back"}</h2>
          <p>Adults only. We verify age by date of birth.</p>
        </div>

        {mode === "register" ? (
          <form onSubmit={handleRegister} className="form">
            <label>
              <span>Name</span>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
              />
            </label>
            <label>
              <span>Date of birth</span>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => update("dob", e.target.value)}
              />
            </label>
            {error && <div className="error">{error}</div>}
            <button className="btn primary" type="submit">Register</button>
          </form>
        ) : (
          <form onSubmit={handleSignIn} className="form">
            <label>
              <span>Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
              />
            </label>
            {error && <div className="error">{error}</div>}
            <button className="btn primary" type="submit">Sign in</button>
          </form>
        )}

        <div className="auth-switch">
          {mode === "register" ? (
            <>
              <span>Already have an account?</span>
              <button className="link" onClick={() => setMode("signin")}>Sign in</button>
            </>
          ) : (
            <>
              <span>New here?</span>
              <button className="link" onClick={() => setMode("register")}>Create account</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Profile({ user, onUpdate }) {
  const [bio, setBio] = useState(user?.profile?.bio || "");
  const [location, setLocation] = useState(user?.profile?.location || "");
  const [photoDataUrl, setPhotoDataUrl] = useState(user?.profile?.photoDataUrl || "");
  const [savedMsg, setSavedMsg] = useState("");

  function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setPhotoDataUrl(evt.target.result);
    };
    reader.readAsDataURL(file);
  }

  function handleSave(e) {
    e.preventDefault();
    const updated = {
      ...user,
      profile: {
        ...user.profile,
        bio: bio.trim(),
        location: location.trim(),
        photoDataUrl,
      },
    };
    saveUser(updated);
    onUpdate(updated);
    setSavedMsg("Profile updated.");
    setTimeout(() => setSavedMsg(""), 1500);
  }

  return (
    <section className="profile">
      <div className="card">
        <h2><IconUser /> My profile</h2>
        <form className="form" onSubmit={handleSave}>
          <div className="avatar-row">
            <div className="avatar">
              {photoDataUrl ? (
                <img src={photoDataUrl} alt="Profile preview" />
              ) : (
                <div className="avatar-placeholder">
                  <IconCamera size={28} />
                </div>
              )}
            </div>
            <div className="avatar-actions">
              <label className="btn ghost">
                <IconCamera /> Upload photo
                <input type="file" accept="image/*" onChange={handlePhotoChange} hidden />
              </label>
              {photoDataUrl && (
                <button type="button" className="btn ghost" onClick={() => setPhotoDataUrl("")}>
                  Remove
                </button>
              )}
            </div>
          </div>

          <label>
            <span>Bio</span>
            <textarea
              placeholder="Tell people what energizes you, what you care about..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
            />
          </label>

          <label>
            <span>Location</span>
            <input
              type="text"
              placeholder="City, State"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </label>

          {savedMsg && <div className="success">{savedMsg}</div>}
          <button className="btn primary" type="submit">Save changes</button>
        </form>
      </div>
    </section>
  );
}

function Preferences({ user, onUpdate }) {
  const [intent, setIntent] = useState(user?.preferences?.intent || "");
  const [interests, setInterests] = useState(user?.preferences?.interests || []);
  const [lookingFor, setLookingFor] = useState(user?.preferences?.lookingFor || []);
  const [ageRange, setAgeRange] = useState(user?.preferences?.ageRange || [18, 65]);
  const [savedMsg, setSavedMsg] = useState("");

  const intentOptions = ["Dating", "Relationship", "Hookup", "Friends With Benefits"];
  const interestOptions = ["Music", "Movies", "Fitness", "Foodie", "Travel", "Tech", "Art"];
  const lookingForOptions = ["Chat", "Meetups", "Long-term", "Short-term"];

  function toggle(list, setList, value) {
    setList((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  }

  function handleSave(e) {
    e.preventDefault();
    const updated = {
      ...user,
      preferences: {
        intent,
        interests,
        lookingFor,
        ageRange,
      },
    };
    saveUser(updated);
    onUpdate(updated);
    setSavedMsg("Preferences saved.");
    setTimeout(() => setSavedMsg(""), 1500);
  }

  return (
    <section className="preferences">
      <div className="card">
        <h2><IconSettings /> Preferences</h2>

        <form className="form" onSubmit={handleSave}>
          <div className="grid-2">
            <div>
              <label>
                <span>Intent</span>
                <select value={intent} onChange={(e) => setIntent(e.target.value)}>
                  <option value="">Select your intent</option>
                  {intentOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>

              <fieldset className="fieldset">
                <legend>Interests</legend>
                <div className="chips">
                  {interestOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      className={`chip ${interests.includes(opt) ? "active" : ""}`}
                      onClick={() => toggle(interests, setInterests, opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div>
              <fieldset className="fieldset">
                <legend>What you’re looking for</legend>
                <div className="chips">
                  {lookingForOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      className={`chip ${lookingFor.includes(opt) ? "active" : ""}`}
                      onClick={() => toggle(lookingFor, setLookingFor, opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label>
                <span>Preferred age range</span>
                <div className="age-range">
                  <input
                    type="number"
                    min={18}
                    max={99}
                    value={ageRange[0]}
                    onChange={(e) => setAgeRange([Number(e.target.value), ageRange[1]])}
                  />
                  <span>to</span>
                  <input
                    type="number"
                    min={ageRange[0]}
                    max={99}
                    value={ageRange[1]}
                    onChange={(e) => setAgeRange([ageRange[0], Number(e.target.value)])}
                  />
                </div>
              </label>
            </div>
          </div>

          {savedMsg && <div className="success">{savedMsg}</div>}
          <button className="btn primary" type="submit">Save</button>
        </form>
      </div>
    </section>
  );
}

function Dashboard({ user, onNavigate }) {
  const age = useMemo(() => calculateAge(user?.dob), [user]);

  return (
    <section className="dashboard">
      <div className="card">
        <div className="dash-header">
          <div className="dash-avatar">
            {user?.profile?.photoDataUrl ? (
              <img src={user.profile.photoDataUrl} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                <IconUser size={28} />
              </div>
            )}
          </div>
          <div>
            <h2>Hi, {user?.name}</h2>
            <p>{age ? `${age} years old` : "Age unavailable"}</p>
            {user?.profile?.location && <p className="muted">{user.profile.location}</p>}
          </div>
        </div>

        <div className="dash-grid">
          <div className="dash-card">
            <h3><IconUser /> Your profile</h3>
            <p>{user?.profile?.bio || "Add a bio to share a bit about yourself."}</p>
            <button className="btn ghost" onClick={() => onNavigate("profile")}>Edit profile</button>
          </div>

          <div className="dash-card">
            <h3><IconSettings /> Your preferences</h3>
            <p>
              {user?.preferences?.intent
                ? `Intent: ${user.preferences.intent}`
                : "Set your intent to tailor matches."}
            </p>
            <p className="muted">
              Interests: {user?.preferences?.interests?.length ? user.preferences.interests.join(", ") : "None selected"}
            </p>
            <button className="btn ghost" onClick={() => onNavigate("preferences")}>Edit preferences</button>
          </div>

          <div className="dash-card highlight">
            <h3><IconHeart /> Ready to meet people?</h3>
            <p>Your matches will appear here once you’ve set your intent and interests.</p>
            <div className="inline-actions">
              <button className="btn primary" onClick={() => onNavigate("preferences")}>Set intent</button>
              <button className="btn ghost" onClick={() => onNavigate("profile")}>Add photo</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===========================
   Main App
   =========================== */

export default function App() {
  const [view, setView] = useState("landing"); // 'landing' | 'auth' | 'dashboard' | 'profile' | 'preferences'
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = loadUser();
    if (saved) setUser(saved);
  }, []);

  function handleAuthenticated(u) {
    setUser(u);
    setView("dashboard");
  }

  function handleUpdate(u) {
    setUser(u);
  }

  function handleLogout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setView("landing");
  }

  return (
    <div className="app">
      <Navbar user={user} onNavigate={setView} onLogout={handleLogout} />

      {view === "landing" && <Landing onGetStarted={() => setView("auth")} />}
      {view === "auth" && <Auth onAuthenticated={handleAuthenticated} />}
      {view === "dashboard" && user && <Dashboard user={user} onNavigate={setView} />}
      {view === "profile" && user && <Profile user={user} onUpdate={handleUpdate} />}
      {view === "preferences" && user && <Preferences user={user} onUpdate={handleUpdate} />}

      <footer className="footer">
        <p className="muted">PulseMatch — built for adults 18+ who value clarity and connection.</p>
      </footer>
    </div>
  );
}