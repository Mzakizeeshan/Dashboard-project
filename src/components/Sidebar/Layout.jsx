import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "./app-sidebar"
import { ModeToggle } from "../mode-toggle"
import ProfileMenu from "./Profile-menu"
import StudentList from "../Table/Student-list"

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-screen">
                <div className="p-2 flex justify-between items-center w-full border-2">

        <SidebarTrigger />
        <ModeToggle />
        </div>
        <div className="p-2 flex justify-between items-center w-full border-2">
            
            
     
        </div>

      </main>
    </SidebarProvider>
  )
}