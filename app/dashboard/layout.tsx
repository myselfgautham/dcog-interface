import React from 'react';

import { Separator } from '@base-ui/react';

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/sidebar/app-sidebar';
import { BreadcrumbDisplay } from '@/components/breadcrumbs/BreadcrumbDisplay';
import { BreadcrumbProvider } from '@/components/breadcrumbs/BreadcrumbProvider';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

export default function DashboardLayout(props: DashboardLayoutProps) {
  return (
    // Manages and shares the sidebar's state across child components
    <SidebarProvider>
      {/* The primary application sidebar used globally by default */}
      <AppSidebar />
      {/* Renders a styled <main> with the other page contents  */}
      <SidebarInset>
        {/* Exposes the breadcrumb's state across child components */}
        <BreadcrumbProvider>
          {/* Sidebar header with breadcrumbs and a sidebar trigger  */}
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
              {/* Sidebar trigger used to open and close the sidebar */}
              <SidebarTrigger className="-ms-1" />
              {/* Vertical separator between sidebar trigger and breadcrumbs  */}
              <Separator
                orientation="vertical"
                className="bg-border me-2 h-4 w-px shrink-0"
              />
              {/* Breadcrumbs showing the user's current position */}
              <BreadcrumbDisplay />
            </div>
          </header>
          {/* Primary content box with a flex layout */}
          <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
            {props.children}
          </div>
        </BreadcrumbProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
