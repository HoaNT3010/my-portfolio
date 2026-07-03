import { useState } from "react";
import { Container } from "../common/Container";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenuButton } from "./MobileMenuButton";
import { MobileNav } from "./MobileNav";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <DesktopNav />
          <MobileMenuButton open={open} onClick={() => setOpen(!open)} />
        </div>

        {open && <MobileNav onLinkClick={() => setOpen(false)} />}
      </Container>
    </header>
  );
};
