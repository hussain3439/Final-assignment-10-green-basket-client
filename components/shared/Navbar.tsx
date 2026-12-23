"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import {
  CircleUser,
  LayoutDashboard,
  LogOut,
  MenuIcon,
  ShoppingCart,
  User,
} from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { cn } from "cn"
import Image from "next/image"

import { signOut, useSession } from "@/lib/auth-client"
import { getCartCountAction } from "@/lib/actions/cart"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"

const navLinkBase =
  "rounded-full px-4 py-2 text-sm font-medium text-gray-600 outline-none transition-all duration-200 hover:bg-green-50 hover:text-green-700 focus-visible:ring-2 focus-visible:ring-green-500/40"

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`)
}

// Logo + Brand name (dark = true হলে সাদা লেখা, dark background এর জন্য)
function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Green Basket home"
      className="group flex shrink-0 items-center gap-2.5"
    >
      <Image
        src="/logo-icon.png"
        alt="Green Basket"
        width={40}
        height={40}
        priority
        className="size-9 rounded-xl shadow-lg shadow-green-900/30 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6 sm:size-10"
      />

      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight sm:text-xl">
          <span className={dark ? "text-white" : "text-neutral-900"}>
            Green
          </span>{" "}
          <span className="bg-gradient-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent">
            Basket
          </span>
        </span>

        {/* ছোট tagline (মোবাইলে লুকানো) */}
        <span className="mt-1 hidden text-[9px] font-medium tracking-[0.3em] text-neutral-500 uppercase sm:block">
          Fresh & Organic
        </span>
      </div>
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()

  const { data: session, isPending } = useSession()
  const user = session?.user

  // Cart এর product সংখ্যা (dynamic)
  const [cartCount, setCartCount] = useState<number>(0)

  // Fetch cart count when session loads
 useEffect(() => {
  const fetchCartCount = async () => {
    if (user) {
      const count = await getCartCountAction()
      setCartCount(count)
    } else {
      setCartCount(0)
    }
  }

  fetchCartCount()

  window.addEventListener("cart-updated", fetchCartCount)

  return () => {
    window.removeEventListener("cart-updated", fetchCartCount)
  }
}, [user])

  // Dashboard এর link: user এর role অনুযায়ী (customer / manager)
  const dashboardHref = `/dashboard/${user?.role ?? "customer"}`

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    // লগইন করা থাকলেই Dashboard দেখাবে
    ...(user ? [{ label: "Dashboard", href: dashboardHref }] : []),
  ]

  const handleSignOut = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/signin") // redirect to login page
        },
      },
    })
  }

  return (
    <header
      data-slot="navbar"
      className="sticky top-0 z-50 w-full border-b border-gray-200/70 bg-white/80 shadow-sm backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-3">
        {/* Logo + Brand */}
        <BrandLogo />

        {/* Desktop */}
        <div className="flex items-center justify-end gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    navLinkBase,
                    active &&
                      "bg-green-600 text-white hover:bg-green-600 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Separator
              orientation="vertical"
              className="mx-2 h-5 bg-gray-200"
            />
          </nav>

          {/* Cart Icon (static count) */}
          <Link
            href="/dashboard/customer/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative rounded-full p-2.5 text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700"
          >
            <ShoppingCart className="size-5" />

            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isPending ? (
            // Loading State
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="hidden h-9 w-20 rounded-md md:block" />
            </div>
          ) : user ? (
            <DropdownMenu>
              {/* Trigger: avatar না, lucide icon */}
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label="Open user menu"
                    className="rounded-full p-2 text-gray-600 outline-none transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:ring-2 focus-visible:ring-green-500/40"
                  />
                }
              >
                <CircleUser className="size-7" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" sideOffset={8} className="w-64">
                {/* Avatar + username + email (dropdown এর ভেতরে) */}
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex items-center gap-3 font-normal">
                    <Avatar className="size-10 ring-2 ring-green-500/70">
                      <AvatarImage
                        src={user?.image || ""}
                        alt={user?.name || "User"}
                      />

                      <AvatarFallback className="bg-green-100 font-semibold text-green-800">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {user.name || "Unknown User"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem render={<Link href="/profile" />}>
                  <User className="size-4" />
                  My Profile
                </DropdownMenuItem>

                <DropdownMenuItem render={<Link href={dashboardHref} />}>
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
                  <LogOut className="size-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className={cn(navLinkBase, "text-green-700")}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="hidden items-center justify-center rounded-full bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-500 md:inline-flex"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile version*/}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  aria-label="Open menu"
                  className="group relative h-11 w-11 rounded-xl border border-green-600/20 bg-white/80 text-green-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-green-600/40 hover:bg-green-50 hover:text-green-800 hover:shadow-md focus-visible:ring-2 focus-visible:ring-green-500/40 active:scale-95 md:hidden"
                />
              }
            >
              <MenuIcon />
              <span className="sr-only">Toggle menu</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 gap-0 border-white/10 bg-[#0b0b0b] text-white [&_[data-slot=sheet-close]]:hover:bg-white/10 [&_[data-slot=sheet-close]]:hover:text-white"
            >
              <SheetHeader className="border-b border-white/10">
                <SheetTitle className="sr-only">Main menu</SheetTitle>
                <BrandLogo dark />
              </SheetHeader>

              {/* mobile menu____________________________________________ */}
              <nav aria-label="Main" className="flex flex-col gap-1 p-3">
                {navLinks.map((link) => (
                  <SheetClose
                    nativeButton={false}
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className="rounded-lg px-3 py-2.5 text-sm text-neutral-300 hover:bg-white/10 hover:text-white"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>

              <SheetFooter className="gap-2 border-t border-white/10 p-3">
                {isPending ? null : user ? (
                  <>
                    {/* Profile link */}
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/profile"
                          className="rounded-lg border border-white/10 px-3 py-2.5 text-center text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                        />
                      }
                    >
                      My Profile
                    </SheetClose>

                    {/* Logout button */}
                    <SheetClose
                      onClick={handleSignOut}
                      render={
                        <Button
                          size="lg"
                          variant="outline"
                          className="w-full border-white/15 bg-transparent text-white hover:bg-destructive/20 hover:text-destructive"
                        />
                      }
                    >
                      <LogOut className="size-4" />
                      Logout
                    </SheetClose>
                  </>
                ) : (
                  <>
                    {/* user not login then show Login / Register */}
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/signin"
                          className="rounded-lg border border-white/10 px-3 py-2.5 text-center text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                        />
                      }
                    >
                      Login
                    </SheetClose>

                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/signup"
                          className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 text-sm font-semibold text-white shadow-lg shadow-green-900/30 transition hover:brightness-110"
                        />
                      }
                    >
                      Register
                    </SheetClose>
                  </>
                )}
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}