import { FaUser } from "react-icons/fa6";

export default function NoProfile() {
  return (
    <div className="relative flex-center rounded-full h-8 w-8 border overflow-hidden bg-foreground/20 border-foreground text-foreground/70">
      <FaUser className="w-6.5 h-7" />
    </div>
  );
}
