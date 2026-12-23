"use client"

import * as React from "react"
import { useSession } from "@/lib/auth-client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import {
  Mail,
  User,
  Shield,
  Clock,
  Loader2,
  Package,
  Heart,
  ClipboardList,
  ShoppingBasket,
  ChevronRight,
  ArrowLeft,
  Pencil,
} from "lucide-react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ProfileUpdateDialog } from "@/components/profile/ProfileUpdateDialogue"

// Green Basket Roles
type AuthRole = "customer" | "manager" | "admin"

type RoleInfo = {
  label: string
  value: AuthRole
  variant: "default" | "secondary" | "outline"
}

const ROLE_MAP: Record<AuthRole, RoleInfo> = {
  customer: {
    label: "Customer",
    value: "customer",
    variant: "default",
  },
  manager: {
    label: "Manager",
    value: "manager",
    variant: "secondary",
  },
  admin: {
    label: "Admin",
    value: "admin",
    variant: "outline",
  },
}

// Role-based dashboard links (change href to match your folder names)
const DASHBOARD_LINKS = {
  customer: [
    { title: "Browse Products", href: "/products", icon: ShoppingBasket },
    { title: "My Orders", href: "/dashboard/customer/my-orders", icon: ClipboardList },
    { title: "Wishlist", href: "/dashboard/customer/wishlist", icon: Heart },
  ],
  manager: [
    { title: "Add Product", href: "/dashboard/manager/add-product", icon: Package },
    { title: "Manage Products", href: "/dashboard/manager/products", icon: ShoppingBasket },
    { title: "Manage Orders", href: "/dashboard/manager/orders", icon: ClipboardList },
  ],
  admin: [
    { title: "All Users", href: "/dashboard/admin/users", icon: User },
    { title: "All Products", href: "/dashboard/admin/products", icon: Package },
    { title: "All Orders", href: "/dashboard/admin/orders", icon: ClipboardList },
  ],
}

// Get role information
function getRoleInfo(role: string | undefined): RoleInfo {
  if (role && role in ROLE_MAP) {
    return ROLE_MAP[role as AuthRole]
  }

  return ROLE_MAP.customer
}

// Format registration date
function formatDate(dateValue: string | Date | undefined): string {
  if (!dateValue) return "Not available"

  const date = new Date(dateValue)

  if (Number.isNaN(date.getTime())) {
    return "Not available"
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function ProfilePage() {
  const [dialogOpen, setDialogOpen] = React.useState(false)

  const { data: session, isPending } = useSession()
  const router = useRouter()

  const user = session?.user

  // Redirect unauthenticated users
  React.useEffect(() => {
    if (!isPending && !user) {
      router.replace("/sign-in")
    }
  }, [isPending, user, router])

  // Loading state
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const roleInfo = getRoleInfo(user.role ?? undefined)

  const quickActions = DASHBOARD_LINKS[roleInfo.value]

  // Small info boxes shown under the profile header
  const infoItems = [
    {
      label: "Email",
      value: user.email || "No email",
      icon: Mail,
    },
    {
      label: "Member since",
      value: formatDate(user.createdAt),
      icon: Clock,
    },
    {
      label: "Role",
      value: `${roleInfo.label} account`,
      icon: Shield,
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      {/* Top bar */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-10 lg:px-8">
          {/* Page Title */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              My Profile
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage your Green Basket account information
            </p>
          </div>

          {/* Profile Card */}
          <Card className="overflow-hidden p-0">
            {/* Banner */}
            <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent sm:h-32" />

            <CardContent className="px-4 pb-6 sm:px-8 sm:pb-8">
              {/* Avatar + name + button */}
              <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                  <Avatar className="size-24 border-4 border-background shadow-md sm:size-28">
                    <AvatarImage
                      src={user.image || undefined}
                      alt={user.name || "Profile"}
                    />

                    <AvatarFallback className="text-3xl font-semibold">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 space-y-2 sm:pb-1">
                    <h2 className="truncate text-xl font-semibold text-foreground sm:text-2xl">
                      {user.name || "Unnamed User"}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={roleInfo.variant}>{roleInfo.label}</Badge>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
                        <span className="size-1.5 rounded-full bg-primary" />
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setDialogOpen(true)}
                  className="w-full sm:w-auto"
                >
                  <Pencil className="mr-2 size-4" />
                  Update Profile
                </Button>
              </div>

              {/* Info boxes: 1 column on mobile, 3 columns from tablet up */}
              <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
                {infoItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="truncate text-sm font-medium text-foreground">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Role Specific Dashboard */}
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {roleInfo.label} Dashboard
                </h2>

                <p className="text-sm text-muted-foreground">
                  Quick access to your dashboard activities
                </p>
              </div>

              <Link
                href={`/dashboard/${roleInfo.value}`}
                className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Go to Dashboard
              </Link>
            </div>

            {/* Quick actions: 1 column mobile, 2 tablet, 3 desktop */}
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {quickActions.map((action) => {
                const Icon = action.icon

                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>

                      <span className="text-sm font-medium text-foreground">
                        {action.title}
                      </span>
                    </div>

                    <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )
              })}
            </div>
          </section>

          {/* Profile Update Dialog */}
          <ProfileUpdateDialog open={dialogOpen} onOpenChange={setDialogOpen} />
        </div>
      </main>
    </div>
  )
}