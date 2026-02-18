import Link from "next/link";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">R.R</div>

      <div className="nav-links">
        <Link href="/">About Me</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/skills">Skills</Link>
      </div>
    </nav>
  );
}
