"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Bell, ChevronDown, Leaf, LogOut, Settings, UserRound } from "lucide-react"

import { signOut, useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"

export default function DashboardHeader() {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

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
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b border-green-100 bg-background/80 px-3 backdrop-blur-md dark:border-border sm:h-20 sm:px-6">
      {/* Left side: sidebar button + brand */}
      <div className="flex items-center gap-3">
        <SidebarTrigger aria-label="Toggle sidebar" />

        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-green-600 text-white">
            <Leaf className="size-5" />
          </span>
          <span className="hidden text-lg font-bold tracking-tight sm:block">
            Green Basket
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="relative rounded-full hover:bg-green-50 dark:hover:bg-muted"
        >
          <Bell className="size-5" />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-green-600 ring-2 ring-background" />
        </Button>

        {/* Profile dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                aria-label="Open account menu"
                className="h-12 gap-2 rounded-full border border-green-100 py-1 pr-2 pl-1 hover:bg-green-50 dark:border-border dark:hover:bg-muted sm:pr-3"
              />
            }
          >
            <Avatar className="size-9 ring-2 ring-green-500 ring-offset-2 ring-offset-background">
              <AvatarImage src={user?.image || undefined} alt={user?.name || "User"} />
              <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-700 font-semibold text-white">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <span className="hidden max-w-32 truncate text-sm font-semibold sm:block">
              {user?.name || "User"}
            </span>

            <ChevronDown className="size-4 text-muted-foreground" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>

              <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
                <UserRound className="mr-2 size-4" />
                My Profile
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Settings className="mr-2 size-4" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleSignOut}
              className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <LogOut className="mr-2 size-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}