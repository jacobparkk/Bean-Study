"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";

export default function Nav() {
  const { data: session } = useSession();
  const user = session?.user?.name;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div className="nav-links">
          {user && (
            <>
              <Link href="/locations">Locations</Link>
              <Link href="/studyhub">Study Hub</Link>
            </>
          )}
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>

      <div className="nav-center">
        <Link href="/" className="logo-container">
          <Image
            src="/logo.png"
            alt="BeanStudy logo"
            width={50}
            height={50}
            className="logo-img"
          />
          <h1 className="logo-title">BeanStudy</h1>
        </Link>
      </div>

      <div className="nav-right">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search"
            className="search-bar"
          />
          <button className="search-btn">🔍</button>
        </div>

        {user ? (
          <>
            <span className="user-name">{user}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
            <Image
              src="/user-icon.png"
              alt="User icon"
              width={50}
              height={50}
              className="user-icon"
            />
          </>
        ) : (
          <>
            <Link href="/register" className="register-nav-link">
              Register
            </Link>
            <Link href="/login" className="login-btn-link">
              <button className="login-btn">Login</button>
            </Link>
          </>
        )}
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {user && (
            <>
              <Link href="/locations" onClick={() => setMenuOpen(false)}>
                Locations
              </Link>
              <Link href="/studyhub" onClick={() => setMenuOpen(false)}>
                Study Hub
              </Link>
            </>
          )}
          {!user && (
            <>
              <Link href="/register" onClick={() => setMenuOpen(false)}>
                Register
              </Link>
              <Link href="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            </>
          )}
          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}