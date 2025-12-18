"use client"

import {
  Bell,
  Check,
  Globe,
  Home,
  Keyboard,
  Link,
  Lock,
  Menu,
  MessageCircle,
  Paintbrush,
  Settings,
  Video,
  X,
} from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar"
import { DialogSidebar } from "./dialog-sidebar"



const data = {
  nav: [
    { name: "Notifications", icon: Bell },
    { name: "Navigation", icon: Menu },
  ],
}

interface SettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}




type User = {
    user: { 
        name: string,
        email: string,
        avatar: string,
        tag: string,
    }
}

export function SettingsDialog({ user }: User) {
  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-2 w-full cursor-pointer">
        <div className="flex flex-row items-center justify-center gap-3 rounded-md">
            <span>{user.name}</span>
            <Avatar className="h-10 w-10 rounded-md">
                <AvatarImage src={user.avatar} alt={user.name} className="rounded-md"/>
                <AvatarFallback className="rounded-sm">CN</AvatarFallback>
            </Avatar>
        </div>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="flex flex-row overflow-hidden max-h-4/5 min-w-3/5 p-0 ">
        <DialogTitle className="sr-only">Settings</DialogTitle>
        <DialogDescription className="sr-only">
          Customize your settings here.
        </DialogDescription>
        <SidebarProvider
            style={
                {
                "--sidebar-width": "19rem",
                } as React.CSSProperties
            }
            className="flex w-full"
        >
            <DialogSidebar />
            
        </SidebarProvider>
        
      </DialogContent>
    </Dialog>
  )
}
