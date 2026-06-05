"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/icons";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Side - Login Form */}
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          {/* Logo */}
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground">
                <span className="text-lg font-bold text-background">HW</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold tracking-tight">HappyWise</h1>
                <p className="text-sm text-muted-foreground">Operations Dashboard</p>
              </div>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2>
            <p className="mt-2 text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@happywise.com"
                className="h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button
                  type="button"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Forgot password?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="h-11"
                required
              />
            </div>

            <Button
              type="submit"
              className="h-11 w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <Icons.refresh className="h-4 w-4 animate-spin" />
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Need help?{" "}
            <button className="font-medium text-foreground hover:underline">
              Contact support
            </button>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden w-1/2 bg-foreground lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-16">
        <div className="max-w-lg text-center">
          {/* Abstract Illustration */}
          <div className="mx-auto mb-12 w-full max-w-sm">
            <svg
              viewBox="0 0 400 300"
              className="w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Dashboard mockup */}
              <rect x="40" y="40" width="320" height="220" rx="12" className="fill-background/10" />
              <rect x="60" y="60" width="120" height="60" rx="8" className="fill-background/20" />
              <rect x="200" y="60" width="140" height="60" rx="8" className="fill-background/20" />
              <rect x="60" y="140" width="280" height="100" rx="8" className="fill-background/15" />
              
              {/* Chart lines */}
              <path d="M80 200 L120 180 L160 190 L200 160 L240 170 L280 140 L320 150" stroke="white" strokeWidth="3" strokeLinecap="round" className="opacity-40" />
              
              {/* Decorative circles */}
              <circle cx="80" cy="80" r="15" className="fill-background/30" />
              <circle cx="220" cy="80" r="12" className="fill-background/25" />
              <circle cx="320" cy="200" r="8" className="fill-background/20" />
              
              {/* Data points */}
              <circle cx="80" cy="200" r="4" className="fill-background" />
              <circle cx="120" cy="180" r="4" className="fill-background" />
              <circle cx="160" cy="190" r="4" className="fill-background" />
              <circle cx="200" cy="160" r="4" className="fill-background" />
              <circle cx="240" cy="170" r="4" className="fill-background" />
              <circle cx="280" cy="140" r="4" className="fill-background" />
              <circle cx="320" cy="150" r="4" className="fill-background" />
            </svg>
          </div>

          <h3 className="mb-4 text-2xl font-semibold text-background">
            Financial Operations Dashboard
          </h3>
          <p className="text-background/70">
            Streamline your client management, track tasks, and gain insights into your financial advisory operations.
          </p>

          {/* Features */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-background/10">
                <Icons.clients className="h-6 w-6 text-background" />
              </div>
              <p className="text-sm text-background/70">Client Management</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-background/10">
                <Icons.tasks className="h-6 w-6 text-background" />
              </div>
              <p className="text-sm text-background/70">Task Tracking</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-background/10">
                <Icons.analytics className="h-6 w-6 text-background" />
              </div>
              <p className="text-sm text-background/70">Analytics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
