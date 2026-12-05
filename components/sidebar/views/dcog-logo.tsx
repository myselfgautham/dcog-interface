import { SidebarMenuButton } from '@/components/ui/sidebar';

import { BrainCircuitIcon } from 'lucide-react';

export default function DcogSidebarLogo() {
  return (
    // Render a button with transparent background and default cursor
    <SidebarMenuButton size={'lg'} className="cursor-default bg-transparent!">
      {/* Primary container with the D.Cog. logo */}
      <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
        <BrainCircuitIcon />
      </div>
      {/* D.Cog. text with optional additional text */}
      <div className="grid flex-1 text-start text-base leading-tight">
        <span className="font-heading truncate font-medium tracking-wide">
          D.Cog.
        </span>
        {/* Additional texts below this point */}
      </div>
    </SidebarMenuButton>
  );
}
