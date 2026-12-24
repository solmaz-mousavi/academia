"use client";
import { UserType } from "@/types";
import { useState } from "react";
import UpdateProfileForm from "../../forms/UpdateProfileForm";
import { Button } from "@/components/modules/form-fields";

export default function EditProfile({ user }: { user: UserType }) {
  const [editModal, setEditModal] = useState(false);
  return (
    <div className="relative w-fit">
      <Button onClick={() => setEditModal(true)} variant="info">edit profile</Button>

      {editModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex-center"
          onClick={() => setEditModal(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <UpdateProfileForm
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
