import ShadcnDrawerDemo from "@/components/demo/shadcn-drawer-demo"
import ShadcnBaseDrawerDemo from "@/components/demo/shadcn-base-drawer-demo"
import BaseUiDrawerDemo from "@/components/demo/base-ui-drawer-demo"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans max-w-7xl mx-auto">
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3 w-full px-12">
        <ShadcnDrawerDemo />

        <ShadcnBaseDrawerDemo />

        <BaseUiDrawerDemo />
      </div>
    </div>
  )
}
