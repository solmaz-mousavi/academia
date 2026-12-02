"use client";
import Form from "next/form";
import Textarea from "@/components/modules/form/textarea";
import { addComment } from "@/formActions/addComment";
import { DocumentName } from "@/types/comment.type";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

const initialState = {
  message: "",
  error: undefined,
  fields: {
    body: "",
    documentName: "",
    documentID: "",
  },
};

export default function AddCommentForm({
  documentName,
  documentID,
}: {
  documentName: DocumentName;
  documentID: string;
}) {
  const route = useRouter();
  const [state, formAction, isPending] = useActionState(
    addComment,
    initialState
  );

  useEffect(() => {
    if (state.message === "success") {
      toast.success("your comment added successfully");
      route.refresh();
    }
  }, [state.message, route]);

  return (
    <div className="w-full mx-auto py-2 rounded-sm">
      <Form action={formAction}>
        <Textarea
          name="body"
          defaultValue={state.fields.body?.toString()}
          placeholder="Comment here."
          error={state.error?.body}
        />
        <input name="documentID" hidden value={documentID} />
        <input name="documentName" hidden value={documentName} />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="text-white bg-turquoise rounded-sm px-8 py-0.5 text-lg"
          >
            Post
          </button>
        </div>

        {state.error?.form && (
          <p className="text-red-600 text-sm font-light">{state.error.form}</p>
        )}
      </Form>
    </div>
  );
}
