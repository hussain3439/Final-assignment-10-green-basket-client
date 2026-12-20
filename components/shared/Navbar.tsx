"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, LogOut, MenuIcon, User } from "lucide-react"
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
  "rounded-full px-4 py-2 text-sm font-medium text-gray-600 outline-none transition-all duration-200 hover:bg-primary/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/40"

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`)
}

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()

  const { data: session, isPending } = useSession()
  const user = session?.user
  // console.log(user?.name)

  const navLinks = [
    { label: "All Equipment", href: "/all-equipments" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "How it works", href: "/works" },
    // ...(user ? [{ label: "Dashboard", href: `/dashboard/${user.role}` }] : []),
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
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Equipment Rental home" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Renthobe"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>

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
                    active && "bg-primary text-primary-foreground"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Separator
              orientation="vertical"
              className="mx-2 h-5 bg-white/20"
            />
          </nav>
          {isPending ? (
            // Loading State
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="hidden h-9 w-20 rounded-md md:block" />
            </div>
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label="Open user menu"
                    className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-secondary/80"
                  />
                }
              >
                <Avatar className="size-10 cursor-pointer ring-2 ring-secondary/70 ring-offset-2 ring-offset-[#0e0e0e] transition-shadow hover:ring-secondary">
                  <AvatarImage
                    src={user?.image || ""}
                    alt={user?.name || "User"}
                  />

                  <AvatarFallback className="bg-secondary/20 font-semibold text-secondary-foreground">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" sideOffset={8} className="w-60">
                {/* username or email */}
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-medium text-foreground">
                      {user.name || "Unknown User"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem render={<Link href="/profile" />}>
                  <User className="size-4" />
                  My Profile
                </DropdownMenuItem>

                <DropdownMenuItem
                //   render={<Link href={`/dashboard/${user.role}`} />}
                >
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
                  <LogOut className="size-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className={cn(navLinkBase, "font-medium text-secondary")}
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="hidden items-center justify-center rounded-md bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/90 md:inline-flex"
              >
                Sign Up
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
                  className="group relative -me-2 h-11 w-11 rounded-xl border border-[#6653F3]/20 bg-white/80 text-[#6653F3] shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F70063]/30 hover:bg-[#F70063]/10 hover:text-[#F70063] hover:shadow-md hover:shadow-[#F70063]/10 focus-visible:ring-2 focus-visible:ring-[#6653F3]/40 active:scale-95 md:hidden"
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
                <Link
                  href="/"
                  aria-label="Equipment Rental home"
                  className="shrink-0"
                >
                  <Image
                    src="/logo.png"
                    alt="Renthobe"
                    width={120}
                    height={32}
                    className="h-8 w-auto"
                  />
                </Link>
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

                    {/* Sign Out button */}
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
                      Sign Out
                    </SheetClose>
                  </>
                ) : (
                  <>
                    {/* user not login then show Sign In / Sign Up */}
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/signin"
                          className="rounded-lg border border-white/10 px-3 py-2.5 text-center text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                        />
                      }
                    >
                      Sign In
                    </SheetClose>

                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/signup"
                          className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-secondary to-primary text-sm font-semibold text-white shadow-lg shadow-secondary/25 transition hover:brightness-110"
                        />
                      }
                    >
                      Sign Up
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