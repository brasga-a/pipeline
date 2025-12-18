import * as React from "react"
import { GalleryVerticalEnd } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { NavUser } from "./nav-user"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// This is sample data.
const data = {
  navMain: [
    {
      title: "Teste",
      url: "#",
      items: [
        {
          title: "Account",
          value: "account",
        },
        {
          title: "Password",
          value: "password",
        },
        {
          title: "Teste",
          value: "teste",
        },
      ],
    },
  ],
}

type userData = {
    name: string,
    email: string,
    avatar: string,
    tag: TagVariant,
}

export type TagVariant = "developer" | "designer" | "support" | "manager"

const tagConfig: Record<TagVariant, { label: string; variant: TagVariant }> = {
  developer: { label: "Developer", variant: "developer" },
  designer: { label: "Designer", variant: "designer" },
  support: { label: "Support", variant: "support" },
  manager: { label: "Manager", variant: "manager" },
}

const userData = {
        name: "brasga",
        email: "braga@skelware.com",
        avatar: "https://github.com/brasga-a.png",
        tag: "developer",
    } as userData

export function DialogSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

     const tagInfo = tagConfig[userData.tag] ?? tagConfig.developer

  return (
    <>
        <Tabs defaultValue="account" className="w-full">
            <div className="flex h-full w-full">

                {/* sidebar */}
                <Sidebar variant="floating" {...props}>
                <SidebarHeader>
                    <NavUser user={userData}/>
                </SidebarHeader>

                <SidebarContent>
                <SidebarGroup>
                <SidebarMenu className="gap-2">
                <TabsList className="!bg-sidebar w-full items-start justify-start">
                    {data.navMain.map((item) => (
                    <SidebarMenuItem key={item.title}>
                        <span >
                            {item.title}
                        </span>
                        {item.items?.length ? (
                        <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                            {item.items.map((item) => (
                            <SidebarMenuSubItem key={item.title}>
                                <TabsTrigger className=""  value={item.value}>
                                <p>{item.title}</p>
                                </TabsTrigger>
                            </SidebarMenuSubItem>
                            ))}
                        </SidebarMenuSub>
                        ) : null}
                    </SidebarMenuItem>
                    ))}
                </TabsList>
                </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
                </Sidebar>
                
                {/* Main content */}
                <main className="flex-1">
                    <div className=" py-3 px-4 mx-2 border-b">
                        <span className="text-lg">Account</span>
                    </div>
                        
                    <div className="p-6">
                        <TabsContent value="account">
                            Make changes to your account here.
                        </TabsContent>

                        <TabsContent value="password">
                            Change your password here.
                        </TabsContent>

                        <TabsContent value="teste">
                            Change your password here.
                        </TabsContent>
                    </div>
                </main>

            </div>
        </Tabs>
    </>
  )
}
