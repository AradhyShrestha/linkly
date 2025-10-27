"use client";

import React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-purple-500/30 bg-purple-600/90 backdrop-blur-md text-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link   
          href="/"
          className="text-3xl font-extrabold tracking-tight hover:opacity-90 transition-opacity"
        >
          Linkly
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-lg font-medium">
          <Link href="/" className="hover:text-purple-200 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-purple-200 transition-colors">
            About
          </Link>
          <Link href="/generate" className="hover:text-purple-200 transition-colors">
            Shortener
          </Link>
          <Link href="/contact" className="hover:text-purple-200 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="/generate"
            className="bg-white text-purple-600 font-semibold px-4 py-2 rounded-xl hover:bg-purple-100 transition-colors"
          >
            Try Now
          </Link>
          <Link
            href="/github"
            className="border border-white/30 px-4 py-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            GitHub
          </Link>
        </div>

        {/* Mobile Menu (Hamburger) */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="bg-purple-600 text-white">
            <SheetHeader>
              <SheetTitle className="text-2xl font-bold">Linkly</SheetTitle>
            </SheetHeader>

            <nav className="mt-6 flex flex-col space-y-4 text-lg ">
              <ul className="flex flex-col items-center justify-center gap-y-3">
                <Link href="/" className="hover:text-purple-200 transition-colors">
                  Home
                </Link>
                <Link href="/about" className="hover:text-purple-200 transition-colors">
                  About
                </Link>
                <Link href="/generate" className="hover:text-purple-200 transition-colors">
                  Shortener
                </Link>
                <Link href="/contact" className="hover:text-purple-200 transition-colors">
                  Contact
                </Link>
              </ul>

              <hr className="border-white/20 my-2" />
              <ul className="flex flex-col items-center justify-center space-y-3">
                <Link
                  href="/generate"
                  className="min-w-full bg-white text-purple-600 font-semibold px-4 py-2 rounded-xl text-center hover:bg-purple-100 transition-colors"
                >
                  Try Now
                </Link>
                <Link
                  href="/github"
                  className="min-w-full border border-white/30 px-4 py-2 rounded-xl text-center hover:bg-white/10 transition-colors"
                >
                  GitHub
                </Link>
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
