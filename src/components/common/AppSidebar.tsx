"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  SparklesIcon,
  LayoutDashboardIcon,
  SwordIcon,
  ListChecksIcon,
  DumbbellIcon,
  BrainIcon,
  BriefcaseIcon,
  MicIcon,
  TargetIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { ComponentProps } from "react";
import NavUser from "../NavUser";

const menus = [
  {
    label: "HOME",
    items: [
      {
        label: "대시보드",
        icon: <LayoutDashboardIcon />,
        href: "/",
      },
    ],
  },
  {
    label: "PREPARE",
    items: [
      {
        label: "필살기 관리",
        icon: <SwordIcon />,
        href: "/prepare/skills",
      },
      {
        label: "예상 출제 질문 목록",
        icon: <ListChecksIcon />,
        href: "/prepare/questions",
      },
      {
        label: "연습하기",
        icon: <DumbbellIcon />,
        href: "/prepare/practice",
      },
    ],
  },
  {
    label: "INTERVIEW",
    items: [
      {
        label: "1분 자기소개",
        icon: <MicIcon />,
        href: "/interview/intro",
      },
      {
        label: "지원동기",
        icon: <TargetIcon />,
        href: "/interview/motivation",
      },
      {
        label: "직무면접",
        icon: <BriefcaseIcon />,
        href: "/interview/job",
      },
      {
        label: "임원면접",
        icon: <UsersIcon />,
        href: "/interview/executive",
      },
    ],
  },
  {
    label: "QUESTION BANK",
    items: [
      {
        label: "CS 질문 모음",
        icon: <BrainIcon />,
        href: "/questions/cs",
      },
    ],
  },
];
const user = {
  name: "Choi Namseok",
  email: "choi.namseok@example.com",
  avatar: "/path/to/avatar.jpg",
};

export function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <SparklesIcon className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                {/* TODO: 면접왕 박상아 이런식으로 닉네임 넣기 */}
                <span className="truncate font-medium">면접왕 이형</span>
                <span className="truncate text-xs">면접 트레이너</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          {menus.map((menu) => (
            <SidebarGroup key={menu.label}>
              <SidebarGroupLabel>{menu.label}</SidebarGroupLabel>
              <SidebarMenu>
                {menu.items.map((item) => (
                  <SidebarMenuButton key={item.label}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 font-medium text-sm"
                    >
                      {item.icon}
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
