"use client";
import { ImageWrapper } from "@/components/ui/image";
import { UserType } from "@/types";
import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { LuCamera } from "react-icons/lu";
import UploadProfileForm from "../../forms/UploadProfileForm";

export default function ProfileImage({
  user,
}: {
  user: UserType;
}) {
  const [editModal, setEditModal] = useState(false);
  return (
    <div className="relative w-fit flex-center -top-20">
      <div
        className={`bg-background rounded-full h-40 w-40 border-4 overflow-hidden border-white text-background/70 shadow-lg`}
      >
        {user.image ? (
          <ImageWrapper
            src={user.image}
            alt={user.username}
            sizes="160px"
            className="object-cover w-40 h-40"
          />
        ) : (
          <FaUser className="w-40 h-40 text-foreground/40" />
        )}
      </div>

      <LuCamera
        onClick={() => setEditModal(true)}
        className="text-white bg-primary size-12 p-2.5 rounded-full absolute -bottom-8 right-0"
      />

      {editModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex-center"
          onClick={() => setEditModal(false)}
        >
          <div className="card-solid p-5" onClick={(e) => e.stopPropagation()}>
            <UploadProfileForm
              defaultValue={user}
              userID={user._id}
              setEditModal={setEditModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}
