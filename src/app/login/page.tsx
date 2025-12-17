"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "next-auth/react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Using Suspense for useSearchParams
function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const registered = searchParams.get("registered");
    const urlError = searchParams.get("error");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(
        urlError === "CredentialsSignin" ? "Invalid email or password" : null
    );

    const loginSchema = z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(1, "Password is required"),
    });

    type LoginValues = z.infer<typeof loginSchema>;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
    });

    async function onSubmit(data: LoginValues) {
        setIsLoading(true);
        setError(null);

        try {
            // Use NextAuth signIn
            const result = await signIn("credentials", {
                redirect: false,
                email: data.email,
                password: data.password,
            });

            if (result?.error) {
                setError("Invalid email or password");
                setIsLoading(false);
                return;
            }

            // Success
            router.push("/");
            router.refresh(); // Update session state
        } catch (err) {
            setError("Something went wrong");
            setIsLoading(false);
        }
    }

    return (
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Welcome back</CardTitle>
                <CardDescription className="text-center">
                    Enter your email to sign in to your account
                </CardDescription>
            </CardHeader>
            <CardContent>
                {registered && (
                    <div className="mb-4 p-3 rounded-md bg-green-50 text-green-600 text-sm font-medium flex items-center">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Account created! Please sign in.
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {error && (
                        <div className="p-3 rounded-md bg-red-50 text-red-500 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            className={errors.email ? "border-red-500" : ""}
                            {...register("email")}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="text-sm font-medium leading-none">Password</label>
                            <Link href="/forgot-password" classLoading="text-sm text-blue-600 hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            className={errors.password ? "border-red-500" : ""}
                            {...register("password")}
                        />
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700" type="submit" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Signing in...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </Button>
                </form>

                <div className="text-center text-sm mt-6 text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-blue-600 hover:text-blue-500 font-semibold hover:underline">
                        Sign up
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Visual Side */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-slate-950 p-12 text-white relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute top-0 left-0 w-full h-full z-0">
                    <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[100px]" />
                    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-600/30 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-lg">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 font-bold text-xl">T</div>
                        <span className="text-2xl font-bold">TechAnalytica</span>
                    </div>

                    <h1 className="text-4xl font-bold mb-6">Welcome back to the Community</h1>
                    <p className="text-lg text-slate-300 mb-8">
                        Continue where you left off. Compare new tools, read detailed reviews, and manage your watchlist.
                    </p>
                </div>
            </div>

            {/* Right: Form Side */}
            <div className="flex items-center justify-center p-8 bg-slate-50">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">T</div>
                        <span className="text-xl font-bold text-slate-900">TechAnalytica</span>
                    </div>

                    <Suspense fallback={<div>Loading...</div>}>
                        <LoginForm />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
