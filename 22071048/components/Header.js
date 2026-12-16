"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "홈" },
  { href: "/pantry", label: "냉장고 재료" },
  { href: "/recipes", label: "레시피 찾기" },
  { href: "/about", label: "서비스 소개" }
];

export default function Header() {
  const pathname = usePathname();
  return <header className="header"><Link className="brand" href="/">🥬 냉장고 털기</Link>
    <nav>{links.map((link) => <Link key={link.href} className={pathname === link.href ? "active" : ""} href={link.href}>{link.label}</Link>)}</nav>
  </header>;
}
