import { SidebarProvider } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./components/DashboardSidebar"
import DashboardHeader from "./components/DashboardHeader"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardSidebar />

      <main className="flex min-h-screen min-w-0 flex-1 flex-col bg-green-50 dark:bg-background">
        <DashboardHeader />
        <div className="w-full flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}