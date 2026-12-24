import { ImageWrapper } from "@/components/ui/image";
import { Info } from "@/components/ui/info";
import { SmTitle } from "@/components/modules/titles";
import { DocumentName, ReactionType } from "@/types";
import Link from "next/link";
import { AddReactionForm } from "../../forms";
import StatusBadge from "@/components/ui/badge/StatusBadge";

export default function ReactionThumb({
  title,
  image,
  documentID,
  documentName,
  reaction,
  updatedAt,
}: {
  title?: string;
  image?: string;
  documentID: string;
  documentName: DocumentName | "COMMENT";
  reaction: ReactionType;
  updatedAt: Date;
}) {
  return (
    <div className="relative w-full flex items-center justify-between py-4 border-b border-gray/30">
      <div className="flex items-center gap-3">
        <ImageWrapper
          src={image}
          className="w-30 h-10 rounded-md shadow-sm shrink-0"
        />

        <div className="flex-1">
          <div className="flex items-center gap-2">
            {title && (
              <Link href={`/courses/${documentID}`}>
                <SmTitle title={title} />
              </Link>
            )}
            <StatusBadge>{documentName}</StatusBadge>
          </div>
          <Info
            infoType="date"
            value={updatedAt.toDateString()}
            className="*:text-xs"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-px h-12 bg-gray/30 my-auto mx-3" />
        <AddReactionForm
          initialLike={reaction}
          documentID={documentID}
          documentName={documentName}
          likeClassName="size-10 p-2 bg-primary/10 flex-center text-primary rounded-md"
          dislikeClassName="size-10 p-2 bg-error/10 flex-center text-error rounded-md"
        />
      </div>
    </div>
  );
}
