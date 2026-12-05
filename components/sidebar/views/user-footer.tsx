//TODO: Replacement with actual user data

import { SidebarMenuButton } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function UserFooter() {
  return (
    // Render a button with transparent background
    <SidebarMenuButton size="lg" className="bg-transparent!">
      {/* Display an avatar representing the user */}
      <Avatar>
        {/* Default image used by the avatar components */}
        <AvatarImage
          src="https://api.dicebear.com/11.x/line-face/svg?seed=Oscar"
          alt="Vinayachandran"
        />
        {/* Fallback in case the fetch above fails */}
        <AvatarFallback>GV</AvatarFallback>
      </Avatar>
      {/* Additional user information next to the avatar */}
      <div className="grid flex-1 text-start text-sm leading-tight">
        {/* User's name or nickname, whichever preferred */}
        <span className="truncate font-medium">Vinayachandran</span>
        {/* Email address for easy recognition */}
        <span className="truncate text-xs">someone@example.com</span>
      </div>
    </SidebarMenuButton>
  );
}
