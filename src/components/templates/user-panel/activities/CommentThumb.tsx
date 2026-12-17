"use client";
import { Info } from "@/components/modules/info";
import { SmTitle } from "@/components/modules/titles";
import { ConfirmDelete } from "@/components/modules/toast";
import { DocumentName, ReactionDataType } from "@/types";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuPen, LuTrash2 } from "react-icons/lu";
import { toast } from "react-toastify";
import { ImageWrapper } from "@/components/ui/image";

export default function CommentThumb({
  id,
  title,
  image,
  documentID,
  documentName,
  message,
  reaction,
  createdAt,
}: {
  id: string;
  title?: string;
  image?: string;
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
    <div className="relative w-full py-4 border-b border-gray/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ImageWrapper
            image={image}
            className="w-30 h-10 rounded-md shadow-sm shrink-0"
            darkFilter={false}
          />

          <div className="flex-1">
            <div className="flex items-center gap-2">
              {title && (
                <Link href={`/courses/${documentID}`}>
                  <SmTitle title={title} />
                </Link>
              )}
              <div className="px-4 py-1 bg-primary/10 rounded-full text-xs text-primary font-semibold">
                {documentName}
              </div>
            </div>

            <div className="flex gap-4">
              <Info
                infoType="date"
                value={createdAt.toDateString()}
                className="*:text-xs"
              />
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
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-px h-12 bg-gray/30 my-auto mx-3" />

          <LuPen
            className="text-primary bg-primary/10 cursor-pointer rounded-lg size-8 p-2"
            title="edit"
          />
          <LuTrash2
            className="text-error bg-error/10 cursor-pointer rounded-lg size-8 p-2"
            onClick={() => ConfirmDelete(deleteComment)}
            title="delete"
          />
        </div>
      </div>

      <div className="description text-base">{message}</div>
    </div>
  );
}
