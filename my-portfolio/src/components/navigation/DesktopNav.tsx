import { navigation } from "../../data/navigation";
import { Button } from "../common/Button";
import { NavLink } from "./NavLink";

export const DesktopNav = () => {
  return (
    <nav className="hidden md:flex items-center gap-8">
      {navigation.map((item) => (
        <NavLink key={item.href} item={item} variant="desktop" />
      ))}
      <Button variant="desktop" label="Resume" href="/resume.pdf" />
    </nav>
  );
};
