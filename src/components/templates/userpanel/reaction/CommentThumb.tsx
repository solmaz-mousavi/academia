"use client";
import { Info } from "@/components/modules/info";
import { SmTitle } from "@/components/modules/titles";
import { ConfirmDelete } from "@/components/modules/toast";
import { DocumentName, ReactionDataType } from "@/types";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuTrash2 } from "react-icons/lu";
import { toast } from "react-toastify";

export default function CommentThumb({
  id,
  title,
  documentID,
  documentName,
  message,
  reaction,
  createdAt,
}: {
  id: string;
  title?: string;
  documentID: string;
  documentName: DocumentName;
  message: string;
  createdAt: Date;
  reaction?: ReactionDataType;
}) {
  const router = useRouter();
  const deleteComment = async () => {
    try {
      await axios.delete(`/api/comment/${id}`, {});

      toast.success("Comment deleted successfully.");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };
  return (
    <div className="card-solid relative my-2 w-full py-2 px-4 not-last:border-b not-last:border-gray/40">
      <div className="flex items-center gap-2">
        <div className="absolute top-2 right-2 flex items-center gap-1 px-4 py-1 bg-primary/10 rounded-lg text-sm text-foreground/50">
          {documentName}
        </div>
        {title && (
          <Link href={`/courses/${documentID}`}>
            {" "}
            <SmTitle title={title} />{" "}
          </Link>
        )}
        <p className="description"> {createdAt.toDateString()} </p>
      </div>

      <div className="py-2 baseText">{message}</div>

      <div className="absolute bottom-2 right-2 flex items-center justify-end gap-4">
        <Info
          infoType="like"
          value={reaction?.likeCount || 0}
          className="*:text-base"
        />
        <Info
          infoType="dislike"
          value={reaction?.dislikeCount || 0}
          className="*:text-base"
        />

        <LuTrash2
          className="errorText size-5 cursor-pointer"
          onClick={() => ConfirmDelete(deleteComment)}
        />
      </div>
    </div>
  );
}
