"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link
              href="/"
              className="text-slate-700 hover:text-indigo-600 transition-all duration-200 font-medium relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link
              href="/services"
              className="text-slate-700 hover:text-indigo-600 transition-all duration-200 font-medium relative group"
            >
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link
              href="/portfolio"
              className="text-slate-700 hover:text-indigo-600 transition-all duration-200 font-medium relative group"
            >
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link
              href="/about"
              className="text-slate-700 hover:text-indigo-600 transition-all duration-200 font-medium relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            <Link
              href="/contact"
              className="text-slate-700 hover:text-indigo-600 transition-all duration-200 font-medium relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="hover:bg-slate-100">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border/50">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background/95 backdrop-blur-sm">
              <Link
                href="/"
                className="block px-4 py-3 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200 font-medium"
              >
                Home
              </Link>
              <Link
                href="/services"
                className="block px-4 py-3 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200 font-medium"
              >
                Services
              </Link>
              <Link
                href="/portfolio"
                className="block px-4 py-3 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200 font-medium"
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200 font-medium"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-3 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all duration-200 font-medium"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
