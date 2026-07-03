import type { NavigationItem } from "../../data/navigation";

interface Props {
  item: NavigationItem;
  onClick?: () => void;
  variant?: "desktop" | "mobile";
}

export const NavLink = ({ item, onClick, variant = "desktop" }: Props) => {
  const desktopClasses =
    "text-sm text-slate-800 transition hover:text-slate-900 hover:font-semibold";
  const mobileClasses = "text-slate-800";
  return (
    <a
      href={item.href}
      onClick={onClick}
      className={variant === "desktop" ? desktopClasses : mobileClasses}
    >
      {item.label}
    </a>
  );
};
