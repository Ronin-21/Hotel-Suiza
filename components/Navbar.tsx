"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Inicio" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/reservas", label: "Reservas" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <nav className="absolute z-20 w-full bg-transparent">
      {/* Navbar desktop */}
      <div className="items-center justify-center hidden h-40 gap-16 text-2xl font-medium text-white md:flex">
        {navItems.slice(0, 2).map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <Link href={"/"}>
          <Image
            alt="logo"
            src={"/logo.png"}
            className="invert"
            height={120}
            width={120}
          />
        </Link>
        {navItems.slice(2).map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>

      {/* Navbar mobile */}
      <div className="relative z-30 flex items-center justify-between px-6 py-4 md:hidden">
        <Link href={"/"}>
          <Image
            alt="logo"
            src={"/logo.png"}
            className="invert"
            height={60}
            width={60}
          />
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="relative z-40" // <--- z-index alto para botón
        >
          {isOpen ? (
            <MdClose className="text-4xl text-primary" />
          ) : (
            <GiHamburgerMenu className="text-3xl text-primary" />
          )}
        </button>
      </div>

      {/* Menú desplegable */}
      {isOpen && (
        <div className="fixed top-0 left-0 z-20 flex flex-col items-center justify-center w-full h-screen gap-8 text-2xl text-white md:hidden bg-dark">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
