import { ComponentProps } from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';

import DcogSidebarLogo from '@/components/sidebar/views/dcog-logo';
import MainNavigation from '@/components/sidebar/views/nav-main';
import UserFooter from '@/components/sidebar/views/user-footer';

import { navMainData } from '@/components/sidebar/data/example-data';

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  return (
    // A sidebar that collapses off canvas into the void
    <Sidebar collapsible="offcanvas" {...props}>
      {/* Sidebar header with the D.Cog. logo */}
      <SidebarHeader>
        <DcogSidebarLogo />
      </SidebarHeader>
      {/* Actual sidebar content with the main navigation */}
      <SidebarContent>
        <MainNavigation items={navMainData} />
      </SidebarContent>
      {/* A footer with helpful user information */}
      <SidebarFooter>
        <UserFooter />
      </SidebarFooter>
      {/* To easily close an open the sidebar */}
      <SidebarRail />
    </Sidebar>
  );
}
