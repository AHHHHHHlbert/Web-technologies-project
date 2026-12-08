import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-800 text-white">
      <ul className="flex flex-col gap-2 md:flex-row md:gap-6">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/mon-cv">CV</Link>
        </li>
        <li>
          <Link href="/blog/new">New post</Link>
        </li>
        <li>
          <Link href="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
}
