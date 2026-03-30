'use client'

import React, { useState } from 'react'
import { Menu, X, Home, Users, Folder, Calendar } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavItem = {
  name: string
  href: string
  icon: React.ElementType
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navigation: NavItem[] = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Projects', href: '/projects', icon: Folder },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
  ]

  function classNames(...classes: (string | boolean | undefined)[]): string {
    return classes.filter(Boolean).join(' ')
  }

  return (
    <nav className="bg-white px-4 py-4 shadow-md">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-800">
          Payvia
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.name}
                href={item.href}
                className={classNames(
                  isActive
                    ? 'border-b border-blue-600 text-blue-900'
                    : 'text-gray-700 hover:text-blue-700',
                  'flex items-center gap-1 px-3 py-2 text-sm font-medium'
                )}
              >
                <Icon size={16} />
                {item.name}
              </Link>
            )
          })}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium border rounded-md text-blue-600 hover:bg-blue-700 hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 space-y-2 px-4"
          >
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="w-full flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              )
            })}

            {/* Mobile Buttons */}
            <div className="flex flex-col space-y-2 pt-2">
              <Link
                href="/login"
                className="w-full px-4 py-2 border rounded-md hover:bg-gray-200 text-gray-500 text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md text-center"
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
