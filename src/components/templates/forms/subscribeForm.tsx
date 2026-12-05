"use client";
import Form from "next/form";
import { FaPaperPlane } from "react-icons/fa6";
import { subscribe } from "@/formActions/subscribe";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

const initialState = { message: "", error: undefined, fields: { email: "" } };

export default function SubscribeForm() {
  const [state, formAction, isPending] = useActionState(
    subscribe,
    initialState
  );

  useEffect(() => {
    if (state.message === "success") {
      toast.success("You have subscribed successfuly.");
    }
  }, [state.message]);

  return (
    <div>
      <div className="flex border-b-2 border-b-background/50 px-1 pt-5">
        <Form action={formAction}>
          <input
            type="text"
            placeholder="Enter Email Address"
            name="email"
            defaultValue={state.fields.email?.toString()}
            className="bg-transparent outline-0 w-60"
          />

          <button type="submit" disabled={isPending}>
            <FaPaperPlane />
          </button>
        </Form>
      </div>

      {state.error?.email && (
        <p className="text-amber-200 text-sm font-light">{state.error.email}</p>
      )}
    </div>
  );
}
