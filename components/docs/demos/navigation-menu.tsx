"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerClasses,
} from "@/components/ui/navigation-menu";

const PRODUCT = [
  ["Issues", "Track bugs and requests in one list."],
  ["Projects", "Group issues under a goal and a date."],
  ["Insights", "See what shipped and what is stuck."],
];

export default function NavigationMenuDemo() {
  const stay = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="flex h-[230px] items-start justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[280px] gap-0.5">
                {PRODUCT.map(([title, text]) => (
                  <li key={title}>
                    <NavigationMenuLink href="#" onClick={stay}>
                      <span className="font-medium">{title}</span>
                      <span className="text-[13px] text-ink-2">{text}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-0.5">
                {["Docs", "Changelog", "Status"].map((title) => (
                  <li key={title}>
                    <NavigationMenuLink href="#" onClick={stay}>
                      {title}
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" onClick={stay} className={navigationMenuTriggerClasses}>
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
