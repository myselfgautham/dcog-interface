import React from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';

import { AppSidebar } from '@/components/sidebar/app-sidebar';

//TODO: Add a mechanism for displaying custom breadcrumbs
const breadcrumbs = ['Build your application', 'Data Fetching'];

export default function DashboardPage() {
  return (
    // Manages and shares the sidebar's state across child components
    <SidebarProvider>
      {/* The primary application sidebar used globally by default */}
      <AppSidebar />
      {/* Renders a styled <main> with the other page contents  */}
      <SidebarInset>
        {/* Sidebar header with breadcrumbs and a sidebar trigger  */}
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            {/* Sidebar trigger used to open and close the sidebar */}
            <SidebarTrigger className="-ms-1" />
            {/* Vertical separator between sidebar trigger and breadcrumbs  */}
            <Separator
              orientation="vertical"
              className="me-2 data-vertical:h-4 data-vertical:self-auto"
            />
            {/* Breadcrumbs showing the user's current position */}
            <Breadcrumb>
              {/* Consists of breadcrumbs separated by chevrons  */}
              <BreadcrumbList>
                {/* Render all breadcrumbs except the last one */}
                {breadcrumbs.slice(0, -1).map((item, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      <BreadcrumbLink href={'#'}>{item}</BreadcrumbLink>
                    </BreadcrumbItem>
                    {/* Chevron separator between the breadcrumbs */}
                    <BreadcrumbSeparator />
                  </React.Fragment>
                ))}
                {/* Render the last breadcrumb in a different way */}
                <BreadcrumbItem>
                  {/* Highlights the last item showing current position  */}
                  <BreadcrumbPage>{breadcrumbs.at(-1)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        {/* Primary content box with a flex layout */}
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {/* TODO: Placeholder content; Replace with actual content */}
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
            <div className="bg-muted/50 aspect-video rounded-xl" />
          </div>
          <div className="bg-muted/50 min-h-screen flex-1 rounded-xl md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
