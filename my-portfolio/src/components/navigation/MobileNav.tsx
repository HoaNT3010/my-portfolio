import { navigation } from "../../data/navigation";
import { Button } from "../common/Button";
import { NavLink } from "./NavLink";

interface Props {
  onLinkClick: () => void;
}

export const MobileNav = ({ onLinkClick }: Props) => {
  return (
    <nav className="flex flex-col gap-4 border-t border-slate-800 py-6 md:hidden">
      {navigation.map((item) => (
        <NavLink
          key={item.href}
          item={item}
          variant="mobile"
          onClick={onLinkClick}
        />
      ))}
      <Button variant="desktop" label="Resume" href="/resume.pdf" />
    </nav>
  );
};
