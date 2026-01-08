"use client";

import { OrganizationSwitcher } from "@clerk/nextjs";
import { useTheme } from "next-themes";

export default function OrgSwitcher() {
  const { theme } = useTheme();
  
  return (
    <OrganizationSwitcher 
      hidePersonal
      appearance={{
        baseTheme: theme === "dark" ? undefined : undefined,
        elements: {
          organizationSwitcherTrigger: "border border-gray-300 rounded-md px-5 py-2",
          organizationSwitcherTriggerIcon: "text-white"
        }
      }}
    />
  );
}