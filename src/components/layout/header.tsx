"use client"

import Link from "next/link"
import { Search, Menu, User, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

import { useSession } from "next-auth/react"
import { UserNav } from "./user-nav"

// ... imports

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { data: session } = useSession()

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                        <span className="text-lg font-bold text-white">T</span>
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        TechAnalytica
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-6">
                    <Link href="/categories" className="text-sm font-medium hover:text-primary transition-colors">
                        Categories
                    </Link>
                    <Link href="/products" className="text-sm font-medium hover:text-primary transition-colors">
                        Browse Software
                    </Link>
                    <Link href="/compare" className="text-sm font-medium hover:text-primary transition-colors">
                        Compare
                    </Link>
                    <Link href="/write-review" className="text-sm font-medium hover:text-primary transition-colors">
                        Write a Review
                    </Link>
                </nav>

                {/* Search Bar */}
                <div className="hidden lg:flex flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search software..."
                            className="pl-10 w-full"
                        />
                    </div>
                </div>

                {/* Auth Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                    {session?.user ? (
                        <UserNav user={session.user} />
                    ) : (
                        <>
                            <Button variant="ghost" size="sm" asChild>
                                <Link href="/login">
                                    <LogIn className="mr-2 h-4 w-4" />
                                    Sign In
                                </Link>
                            </Button>
                            <Button size="sm" asChild>
                                <Link href="/signup">Get Started</Link>
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t bg-background p-4">
                    <div className="flex flex-col space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search software..."
                                className="pl-10 w-full"
                            />
                        </div>
                        <Link href="/categories" className="text-sm font-medium hover:text-primary">
                            Categories
                        </Link>
                        <Link href="/products" className="text-sm font-medium hover:text-primary">
                            Browse Software
                        </Link>
                        <Link href="/compare" className="text-sm font-medium hover:text-primary">
                            Compare
                        </Link>
                        <Link href="/write-review" className="text-sm font-medium hover:text-primary">
                            Write a Review
                        </Link>
                        <div className="flex flex-col space-y-2 pt-4 border-t">
                            <Button variant="outline" asChild>
                                <Link href="/login">Sign In</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/signup">Get Started</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}
