"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Since I haven't created the form components wrapper yet, I'll use standard inputs for now
// or quickly create the form wrapper. For speed, I'll use direct inputs with React Hook Form.

const signUpSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignUpValues>({
        resolver: zodResolver(signUpSchema),
    });

    async function onSubmit(data: SignUpValues) {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Registration failed");
            }

            // Redirect to login page on success
            router.push("/login?registered=true");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Visual Side */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-slate-950 p-12 text-white relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute top-0 left-0 w-full h-full z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-lg">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 font-bold text-xl">T</div>
                        <span className="text-2xl font-bold">TechAnalytica</span>
                    </div>

                    <h1 className="text-4xl font-bold mb-6">Join the #1 Community for Software Decisions</h1>
                    <p className="text-lg text-slate-300 mb-8">
                        "TechAnalytica helped us save $50k/year by switching to the right CRM. The reviews are unmatched."
                    </p>

                    <div className="flex items-center gap-4 text-sm text-slate-400">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="h-8 w-8 rounded-full border-2 border-slate-950 bg-slate-800" />
                            ))}
                        </div>
                        <span>Joined by 2M+ professionals</span>
                    </div>
                </div>
            </div>

            {/* Right: Form Side */}
            <div className="flex items-center justify-center p-8 bg-slate-50">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">T</div>
                        <span className="text-xl font-bold text-slate-900">TechAnalytica</span>
                    </div>

                    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md">
                        <CardHeader className="space-y-1">
                            <CardTitle className="text-2xl font-bold text-center">Create an account</CardTitle>
                            <CardDescription className="text-center">
                                Enter your details to get started with your free account
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                {error && (
                                    <div className="p-3 rounded-md bg-red-50 text-red-500 text-sm font-medium">
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Full Name</label>
                                    <Input
                                        id="name"
                                        placeholder="John Doe"
                                        className={errors.name ? "border-red-500" : ""}
                                        {...register("name")}
                                    />
                                    {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        className={errors.email ? "border-red-500" : ""}
                                        {...register("email")}
                                    />
                                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
                                    <Input
                                        id="password"
                                        type="password"
                                        className={errors.password ? "border-red-500" : ""}
                                        {...register("password")}
                                    />
                                    {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                                </div>

                                <Button className="w-full bg-blue-600 hover:bg-blue-700" type="submit" disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Creating account...
                                        </>
                                    ) : (
                                        "Create Account"
                                    )}
                                </Button>
                            </form>

                            <div className="text-center text-sm mt-6 text-muted-foreground">
                                Already have an account?{" "}
                                <Link href="/login" className="text-blue-600 hover:text-blue-500 font-semibold hover:underline">
                                    Sign in
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
