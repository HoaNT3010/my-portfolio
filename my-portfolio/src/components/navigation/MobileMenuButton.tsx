import { HiBars3, HiXMark } from "react-icons/hi2";

interface Props {
  open: boolean;
  onClick: () => void;
}

export const MobileMenuButton = ({ open, onClick }: Props) => {
  return (
    <button
      className="md:hidden"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
    >
      {open ? <HiXMark size={28} /> : <HiBars3 size={28} />}
    </button>
  );
};
