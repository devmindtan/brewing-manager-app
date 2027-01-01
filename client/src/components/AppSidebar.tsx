import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarMenuSub,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  House,
  Settings,
  Users,
  Boxes,
  FlaskConical,
  ClipboardList,
  Building2,
  Beer,
  NotebookText,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem"; // tách riêng component
import { NavUser } from "./NavUser";

import { checkUser } from "./Auth/Check";
const EmptyIcon = () => null;
export default function AppSidebar() {
  const user = checkUser();
  const role = user?.role;
  const menuGroups = [
    {
      label: "Báo cáo & Thống kê",
      items: [
        { title: "Trang chủ", path: "/", icon: House },
        { title: "Thống kê mẻ", path: "/dashboard-batch", icon: BarChart3 },
      ],
    },
    {
      label: "Kho & Sản xuất",
      items: [
        { title: "Nguyên liệu", path: "/ingredients", icon: Boxes },
        { title: "Mẻ nấu", path: "/batchs", icon: FlaskConical },
        { title: "Công thức", path: "/recipes", icon: ClipboardList },
        { title: "Nhà cung cấp", path: "/suppliers", icon: Building2 },
        {
          title: "Sản phẩm bia",
          icon: Beer,
          children: [
            { title: "Danh mục sản phẩm", path: "/product-types" },
            { title: "Lô thành phẩm", path: "/beer-products" },
          ],
        },
      ],
    },
    {
      label: "Hệ thống",
      items: [
        {
          title: "Nhật kí hoạt động",
          path: "/activity-logs",
          icon: NotebookText,
        },
        ...(role === "SUPER_ADMIN"
          ? [{ title: "Quản lí người dùng", path: "/users", icon: Users }]
          : []),
        { title: "Cài đặt", path: "/settings", icon: Settings },
      ],
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="h-12 justify-center border-b px-4">
        <span className="flex items-center gap-2 font-semibold">
          <Beer className="size-4 text-primary" aria-hidden />
          Quản lý nấu bia
        </span>
      </SidebarHeader>

      <SidebarContent className="gap-0 px-2 py-3">
        {menuGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-3">
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            {group.items.map((item, i) => {
              if (item.children) {
                return (
                  <Collapsible key={i} className="group/collapsible">
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton className="h-8 w-full gap-2.5 px-2.5 text-muted-foreground hover:text-foreground group-data-[state=open]/collapsible:text-foreground">
                        <item.icon className="size-4" />
                        {item.title}
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-0.5">
                      <SidebarMenuSub className="text-sm">
                        {item.children.map((child, j) => (
                          <SidebarItem
                            key={j}
                            icon={EmptyIcon}
                            label={child.title}
                            to={child.path}
                          />
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                );
              }
              return (
                <SidebarItem
                  key={i}
                  icon={item.icon}
                  label={item.title}
                  to={item.path}
                />
              );
            })}
          </div>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
