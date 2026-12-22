import { SidebarNav } from "@/components/playground/sidebar-nav";
import { SiteHeader } from "@/components/playground/site-header";
import { ButtonsSection } from "@/components/playground/sections/buttons";
import { FormsSection } from "@/components/playground/sections/forms";
import { Hero } from "@/components/playground/sections/hero";
import { NavigationSection } from "@/components/playground/sections/navigation";
import { OverlaysSection } from "@/components/playground/sections/overlays";
import { ScrollSection } from "@/components/playground/sections/scroll";
import { SurfacesSection } from "@/components/playground/sections/surfaces";
import { ThemingSection } from "@/components/playground/sections/theming";
import { TypographySection } from "@/components/playground/sections/typography";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <Hero />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <SidebarNav />
          </div>
        </aside>
        <main className="min-w-0 space-y-24">
          <ThemingSection />
          <ScrollSection />
          <ButtonsSection />
          <FormsSection />
          <NavigationSection />
          <OverlaysSection />
          <TypographySection />
          <SurfacesSection />
        </main>
      </div>
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        UI/UX Playground · componentes de <a className="underline" href="https://beui.dev">beUI</a>
      </footer>
    </div>
  );
}
