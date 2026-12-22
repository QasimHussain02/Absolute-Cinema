"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  EyeOff,
  LockKeyhole,
  Mail,
  MessageSquareMore,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";
import "./auth-screen.css";

const communityFeatures = [
  {
    icon: MessageSquareMore,
    title: "Join Discussions",
    copy: "Talk about movies,\nshows and more.",
  },
  {
    icon: UsersRound,
    title: "Meet Fans",
    copy: "Find your people.\nShare your taste.",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    copy: "Get personalized\nmovie suggestions.",
  },
  {
    icon: Bookmark,
    title: "Build Watchlists",
    copy: "Save what you love.\nFind what’s next.",
  },
];

function FormField({ children, note, type = "text", icon: Icon, password }) {
  return (
    <label className="auth-field">
      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
      <input
        type={type}
        placeholder={children}
        aria-label={children}
        autoComplete="off"
      />
      {note && <span className="auth-field-note">{note}</span>}
      {password && <EyeOff size={17} strokeWidth={1.8} aria-hidden="true" />}
    </label>
  );
}

export default function AuthScreen({ mode = "signup" }) {
  const isSignup = mode === "signup";
  const switchHref = isSignup ? "/sign-in" : "/sign-up";

  return (
    <main className="auth-page">
      <div className="auth-backdrop" aria-hidden="true" />
      <div className="auth-shade" aria-hidden="true" />

      <header className="auth-header">
        <Link href="/" className="auth-brand" aria-label="Absolute Cinema home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Absolute Cinema" />
        </Link>
        <div className="auth-top-switch">
          <span>
            {isSignup ? "Already have an account?" : "New to Absolute Cinema?"}
          </span>
          <Link href={switchHref}>{isSignup ? "Sign In" : "Sign Up"}</Link>
        </div>
      </header>

      <section className="auth-intro" aria-labelledby="community-title">
        <p className="auth-eyebrow">
          DISCUSS <i>/</i> DISCOVER <i>/</i> CONNECT
        </p>
        <span className="auth-rule" aria-hidden="true" />
        <h1 id="community-title">
          Where Movie Fans <em>Come Together</em>
        </h1>
        <span className="auth-rule auth-rule-second" aria-hidden="true" />
        <p className="auth-description">
          Talk about your favorite movies, meet like-minded fans, get AI-powered
          recommendations and build your ultimate watchlist — all in one place.
        </p>
        {/* <div className="auth-features">
          {communityFeatures.map(({ icon: Icon, title, copy }) => (
            <article key={title} className="auth-feature">
              <Icon size={37} strokeWidth={1.7} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{copy}</p>
            </article>
          ))}
        </div> */}
        {/* <p className="auth-tagline">Same Movies.<br />Different Perspectives.<span /></p> */}
      </section>

      <section className="auth-card" aria-labelledby="auth-title">
        <h2 id="auth-title">
          {isSignup ? "Create Your Account" : "Welcome Back"}
        </h2>
        <p className="auth-card-description">
          {isSignup
            ? "Join a community of movie lovers, share your thoughts, get personalized recommendations and more."
            : "Sign in to continue the conversation and discover what to watch next."}
        </p>

        <form onSubmit={(event) => event.preventDefault()}>
          {isSignup && <FormField icon={UserRound}>Full Name</FormField>}
          <FormField icon={Mail} type="email">
            Email Address
          </FormField>
          {isSignup && (
            <FormField
              icon={UserRound}
              note="This will be your public profile name"
            >
              Username
            </FormField>
          )}
          <FormField icon={LockKeyhole} type="password" password>
            Password
          </FormField>
          {!isSignup && (
            <button type="button" className="auth-forgot">
              Forgot password?
            </button>
          )}
          <button type="submit" className="auth-submit">
            {isSignup ? "Create Account" : "Sign In"}{" "}
            <ArrowRight size={21} strokeWidth={2.1} aria-hidden="true" />
          </button>
          {/* <SocialButtons /> */}
        </form>

        {isSignup ? (
          <p className="auth-legal">
            By creating an account, you agree to our
            <br />
            <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </p>
        ) : (
          <p className="auth-legal auth-login-legal">
            By continuing, you agree to our
            <br />
            <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </p>
        )}
      </section>
    </main>
  );
}
