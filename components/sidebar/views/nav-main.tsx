import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';

import { ChevronRightIcon, type LucideIcon } from 'lucide-react';

// define a type for the items to be rendered
export type NavMainItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  isExpanded?: boolean;
  items?: {
    title: string;
    url: string;
  }[];
};

// props to be given to the function below
interface NavMainProps {
  items: NavMainItem[];
}

export default function MainNavigation(props: NavMainProps) {
  return (
    // SidebarGroup for better spacings, and additional labels
    <SidebarGroup>
      {/* A helpful little label for the SidebarGroup */}
      <SidebarGroupLabel>Platform Basics</SidebarGroupLabel>
      {/* This encloses a set of children in the primary sidebar */}
      <SidebarMenu>
        {/* Render each child as a collapsible with a trigger */}
        {props.items.map((item) => (
          <Collapsible
            key={item.title}
            defaultOpen={item.isExpanded}
            className="group/collapsible"
            render={<SidebarMenuItem />}
          >
            {/* Trigger used to toggle the display status of sub-items */}
            <CollapsibleTrigger
              render={<SidebarMenuButton tooltip={item.title} />}
            >
              {/* An icon and text for a smooth user experience */}
              <item.icon />
              <span>{item.title}</span>
              {/* Chevron that shows whether sub-items are displayed */}
              <ChevronRightIcon className="ms-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
            </CollapsibleTrigger>
            {/* Actual content i.e. sub-items inside the collapsible */}
            <CollapsibleContent>
              {/* Render as a sub-item inside SidebarMenu for better semantics */}
              <SidebarMenuSub>
                {/* Map each sub-item to its own element */}
                {item.items?.map((subItem) => (
                  <SidebarMenuSubItem key={subItem.title}>
                    {/* Link that routes the user to the desired sub-function */}
                    <SidebarMenuSubButton render={<a href={subItem.url} />}>
                      <span>{subItem.title}</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
