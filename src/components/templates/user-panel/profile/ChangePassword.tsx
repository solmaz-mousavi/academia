"use client";
import { useState } from "react";
import { Button } from "@/components/modules/form-fields";
import { ChangePasswordForm } from "../../forms";

export default function ChangePassword() {
  const [editModal, setEditModal] = useState(false);
  return (
    <div className="relative w-fit">
      <Button onClick={() => setEditModal(true)} variant="info">
        Change Password
      </Button>

      {editModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex-center"
          onClick={() => setEditModal(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <ChangePasswordForm />
          </div>
        </div>
      )}
    </div>
  );
}
