
import { SettingsDialog } from "./settings-dialog";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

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

export default async function Header () {

    const userData = {
        name: "brasga",
        email: "braga@skelware.com",
        avatar: "https://github.com/brasga-a.png",
        tag: "developer",
    } as userData

    const tagInfo = tagConfig[userData.tag] ?? tagConfig.developer

    return (
        <header className="w-full h-16 py-4 px-10 border-b flex flex-row justify-between items-center">
            <h1>skelware</h1>
            <div className="flex flex-row items-center justify-center gap-3" >

                        <Badge variant={tagInfo.variant} className="rounded-sm px-3 py-2">{tagInfo.label}</Badge>

                        <Separator orientation="vertical" className="h-6 my-auto"/>

                        <SettingsDialog user={userData}/>
                    </div>
        </header>
    )
}