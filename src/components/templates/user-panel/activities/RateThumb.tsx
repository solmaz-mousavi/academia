import { Info } from "@/components/ui/info";
import { SmTitle } from "@/components/modules/titles";
import { DocumentName } from "@/types";
import Link from "next/link";
import { RateForm } from "../../forms";
import { ImageWrapper } from "@/components/ui/image";
import StatusBadge from "@/components/ui/badge/StatusBadge";

export default function RateThumb({
  title,
  image,
  documentID,
  documentName,
  score,
  updatedAt,
}: {
  title?: string;
  image?: string;
  documentID: string;
  documentName: DocumentName;
  score: number;
  updatedAt: Date;
}) {
  return (
    <div className="flex items-center justify-between relative w-full py-4 border-b border-gray/30">
      <div className="flex items-center gap-5">
        <ImageWrapper
          src={image}
          alt="academia online course"
          sizes="200px"
          className="object-cover w-30 h-15 rounded-full!"
        />

        <div>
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
      <RateForm
        initialScore={score}
        documentID={documentID}
        documentName={documentName}
        className="text-base! text-yellow-600/70!"
      />
    </div>
  );
}
