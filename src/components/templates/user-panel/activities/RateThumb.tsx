import { NoImage } from "@/components/modules/image";
import { Info } from "@/components/modules/info";
import { Score } from "@/components/modules/score";
import { SmTitle } from "@/components/modules/titles";
import { DocumentName } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { RateForm } from "../../forms";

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
    <div className="relative w-full py-8 my-2 border-b border-gray/30">
      <div className="absolute left-0 top-0 bottom-0 w-30 rounded-l-lg overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt="academia online course"
            fill
            sizes="200px"
            className="object-cover"
          />
        ) : (
          <NoImage className="bg-foreground/40 w-30 h-full" />
        )}
        <div className="absolute inset-0 bg-linear-to-r from-white/15 to-white" />
      </div>

      <div className="flex items-center justify-between absolute inset-0 ps-30 z-5">
        <div>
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
          <Info
            infoType="date"
            value={updatedAt.toDateString()}
            className="*:text-xs"
          />
        </div>
        <RateForm
          initialScore={score}
          documentID={documentID}
          documentName={documentName}
          className="text-base! text-yellow-600/70!"
        />
      </div>
    </div>
  );
}
