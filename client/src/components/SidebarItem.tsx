import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  to: string;
}

// Mục menu: đang chọn thì nền xám + biểu tượng màu nhấn, không tô đặc cả dòng.
export const SidebarItem = ({ icon: Icon, label, to }: SidebarItemProps) => (
  <NavLink
    to={to}
    end={to === "/"}
    className={({ isActive }) =>
      cn(
        "group/item flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm",
        isActive
          ? "bg-sidebar-accent font-medium text-foreground"
          : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground"
      )
    }
  >
    {({ isActive }) => (
      <>
        <Icon className={cn("size-4 shrink-0", isActive && "text-primary")} />
        {label}
      </>
    )}
  </NavLink>
);
