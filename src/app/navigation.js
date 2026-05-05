import Link from "next/link";
import "./globals.css";

export default function Layout({ children }) {
  return (
    <>
      <nav className="bg-blue-600 text-white p-4">
        <ul className="flex space-x-4">
          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/services">Services</Link>
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>

          <li>
          <Link href="/contact">Contact Us</Link>
          </li>
        </ul>
      </nav>
      <main>{children}</main>
    </>
  );
}
