import { SmTitle } from "@/components/modules/titles";
import Link from "next/link";
import NotificationThumb from "./NotificationThumb";
import { LuBell } from "react-icons/lu";
export type NotificationProps = {
  id: string;
  title: string;
  description: string;
};
export default function Notifications() {
  const notifications: NotificationProps[] = [
    {
      id: "1",
      title: "New features in dashboard",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: "2",
      title: "New features in dashboard",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];
  return (
    <div className="card-solid p-5 shrink-0">
      <SmTitle className="text-foreground/80 mb-2">
        <LuBell className="font-semibold text-primary size-5" strokeWidth={3} />
        Notifications
      </SmTitle>

      {notifications.map((item) => (
        <NotificationThumb key={item.id} notification={item} />
      ))}
      <Link
        href="/userpanel/notifications"
        className="text-primary font-semibold block text-center pt-5"
      >
        See All Notifications
      </Link>
    </div>
  );
}
