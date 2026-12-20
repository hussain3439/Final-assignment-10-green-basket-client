"use client"
import Link from "next/link"
import { Suspense, useState, type FormEvent } from "react"
import {
  ArrowLeft,
  EyeIcon,
  EyeOffIcon,
  Leaf,
  LockIcon,
  MailIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@base-ui/react"
import Google from "@/components/shared/Google"

type SignInFormData = {
  email: string
  password: string
}

const SignInForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirectTo") ?? "/"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    // Convert FormData to Object
    const userData = Object.fromEntries(formData.entries()) as SignInFormData

    try {
      const { data, error } = await signIn.email({
        email: userData.email,
        password: userData.password,
        rememberMe: true,
        callbackURL: redirectTo,
      })

      if (error) {
        toast.error("Sign in failed!")
        // console.log(error.message)
        return
      }
      if (data) {
        toast.success("Sign in successfully")
        router.push("/")
      }
      // console.log("Signup successful:", data)
    } catch (error) {
      console.error("Signup Error:", error)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Sign In Card */}
        <div className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 shadow-2xl md:grid-cols-2">
          {/* Left Side */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-green-500 via-green-700 to-emerald-950 p-12 text-white md:flex">
            {/* Decorative blur circles */}
            <div className="absolute -top-20 -right-20 size-64 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-black/20 blur-2xl" />

            {/* Logo */}
            <div className="relative flex items-center gap-2">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                <Leaf className="size-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Green Basket
              </span>
            </div>

            {/* Content */}
            <div className="relative space-y-6">
              <h2 className="text-4xl leading-tight font-bold">
                Welcome back to
                <br />
                fresh living.
              </h2>

              <p className="text-white/80">
                Sign in to continue shopping fresh, organic groceries or to
                manage your store and orders with ease.
              </p>

              <ul className="space-y-3 text-sm text-white/90">
                <li>✓ 100% fresh & organic products</li>
                <li>✓ Same-day doorstep delivery</li>
                <li>✓ Track and manage all your orders</li>
              </ul>
            </div>

            <p className="relative text-xs text-white/60">
              © 2026 Green Basket. All rights reserved.
            </p>
          </div>

          {/* Right Side: Form */}
          <div className="p-8 sm:p-12">
            {/* Home Button (inside the card border) */}
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-green-500/50 hover:bg-green-500/10 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back to Home
            </Link>

            <h1 className="text-2xl font-semibold text-white">Welcome back</h1>

            <p className="mt-2 text-sm text-neutral-400">
              Sign in to your Green Basket account to continue
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-neutral-300">
                  Email
                </Label>

                <div className="relative">
                  <MailIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-10 pl-10 text-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-neutral-300">
                    Password
                  </Label>

                  <Link
                    href="#"
                    className="text-xs font-medium text-green-500 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-500" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="h-10 pr-10 pl-10 text-white"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-500 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="size-4" />
                    ) : (
                      <EyeIcon className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-11 w-full bg-green-600 text-white hover:bg-green-500"
              >
                Sign In
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <Separator className="flex-1 bg-white/10" />
              <span className="text-xs text-neutral-500">OR</span>
              <Separator className="flex-1 bg-white/10" />
            </div>

            <Google />

            <p className="mt-6 text-center text-sm text-neutral-400">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-green-500 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// useSearchParams() must sit inside a Suspense boundary for static prerendering.
const SignInPage = () => (
  <Suspense>
    <SignInForm />
  </Suspense>
)

export default SignInPage