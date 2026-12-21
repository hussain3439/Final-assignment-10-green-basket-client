"use client"

import Link from "next/link"
import {
  Home,
  LayoutDashboard,
  Users,
  Store,
  ShoppingBag,
  Package,
  Tags,
  CreditCard,
  ChartNoAxesCombined,
  Settings,
  User,
  UserRound,
  ClipboardList,
  Truck,
  PlusCircle,
  Boxes,
  ShoppingCart,
  MapPin,
  Headset,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useSession } from "@/lib/auth-client"

const menuItemsByRole = {
  admin: [
    {
      name: "Overview",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Users",
      url: "/dashboard/admin/users",
      icon: Users,
    },
    {
      name: "Manage Stores",
      url: "/dashboard/admin/stores",
      icon: Store,
    },
    {
      name: "Manage Products",
      url: "/dashboard/admin/products",
      icon: Package,
    },
    {
      name: "Categories",
      url: "/dashboard/admin/categories",
      icon: Tags,
    },
    {
      name: "All Orders",
      url: "/dashboard/admin/orders",
      icon: ShoppingBag,
    },
    {
      name: "Transactions",
      url: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
    {
      name: "Analytics",
      url: "/dashboard/admin/analytics",
      icon: ChartNoAxesCombined,
    },
    {
      name: "Profile",
      url: "/dashboard/admin/profile",
      icon: User,
    },
  ],

  customer: [
    {
      name: "Overview",
      url: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      name: "My Cart",
      url: "/dashboard/customer/cart",
      icon: ShoppingCart,
    },
    {
      name: "My Orders",
      url: "/dashboard/customer/orders",
      icon: ClipboardList,
    },
    {
      name: "My Profile",
      url: "/dashboard/customer/profile",
      icon: UserRound,
    },
    {
      name: "AI Grocery Assistant",
      url: "/dashboard/customer/assistant",
      icon: Headset,
    },
  ],

  manager: [
    {
      name: "Overview",
      url: "/dashboard/manager",
      icon: LayoutDashboard,
    },
    {
      name: "My Store",
      url: "/dashboard/manager/store",
      icon: Store,
    },
    {
      name: "All Products",
      url: "/dashboard/manager/products",
      icon: Package,
    },
    {
      name: "Add Product",
      url: "/dashboard/manager/products/add",
      icon: PlusCircle,
    },
    {
      name: "Inventory",
      url: "/dashboard/manager/inventory",
      icon: Boxes,
    },
    {
      name: "Manage Orders",
      url: "/dashboard/manager/orders",
      icon: ShoppingBag,
    },
    {
      name: "Delivery",
      url: "/dashboard/manager/delivery",
      icon: Truck,
    },
    {
      name: "Sales",
      url: "/dashboard/manager/sales",
      icon: ChartNoAxesCombined,
    },
    {
      name: "Profile",
      url: "/dashboard/manager/profile",
      icon: User,
    },
  ],
}

function SidebarSkeleton() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <div className="space-y-4 px-2 py-3">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="h-5 w-5 rounded-md" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export function DashboardSidebar() {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return <SidebarSkeleton />
  }

  const role = session?.user?.role as keyof typeof menuItemsByRole | undefined

  const menuItems = role ? menuItemsByRole[role] : []

  const user = session?.user

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white">
            <ShoppingBag className="h-5 w-5" />
          </div>

          <span className="text-xl font-bold">GreenBasket</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* home button */}
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link href="/" />} tooltip="Home">
                <Home />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarMenu>
            {menuItems.map((item) => {
              const Icon = item.icon

              return (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    render={<Link href={item.url} />}
                    tooltip={item.name}
                  >
                    <Icon />
                    <span>{item.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="h-auto py-2">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={user?.image || ""}
                  alt={user?.name || "User"}
                />
                <AvatarFallback>
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col items-start overflow-hidden">
                <span className="truncate text-sm font-semibold">
                  {user?.name || "User"}
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  {user?.email || ""}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
