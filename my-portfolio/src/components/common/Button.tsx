interface Props {
  variant?: "desktop" | "mobile";
  onClick?: () => void;
  label: string;
  href: string;
}

export const Button = ({
  variant = "desktop",
  onClick,
  label,
  href,
}: Props) => {
  const desktopClasses =
    "rounded-md border border-slate-800 px-4 py-2 text-sm text-slate-800 transition hover:bg-slate-800 hover:text-white";
  const mobileClasses = "text-slate-800";
  return (
    <a
      href={href}
      onClick={onClick}
      className={variant === "desktop" ? desktopClasses : mobileClasses}
    >
      {label}
    </a>
  );
};
