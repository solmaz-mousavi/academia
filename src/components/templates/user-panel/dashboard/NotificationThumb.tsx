import React from "react";
import { LuNewspaper } from "react-icons/lu";
import { NotificationProps } from "./Notifications";

export default function NotificationThumb({
  notification,
}: {
  notification: NotificationProps;
}) {
  return (
    <div className="flex items-center gap-2 border-t border-gray/30 py-5">
      <LuNewspaper className="size-12 rounded-full p-3 bg-primary/20 text-primary shrink-0" />
      <div className="flex-1">
        <p className="font-semibold text-foreground/80">{notification.title}</p>
        <p className="description overflow-hidden text-ellipsis text-justify h-5">
          {notification.description}
        </p>
      </div>
    </div>
  );
}
