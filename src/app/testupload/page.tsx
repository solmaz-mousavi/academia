"use client";

import { useState } from "react";
import UploadField from "@/components/modules/upload/UploadField";
import { UploadResult } from "@/types/shared/upload.type";

export default function TestUploadPage({id="6b11cb72f90a8207e1130e33"}:{id:string}) {
  const [image, setImage] = useState<UploadResult | null>(null);
  const [video, setVideo] = useState<UploadResult | null>(null);

  return (
    <div className="container mx-auto flex flex-col gap-10 py-10">
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Upload Image</h2>

<UploadField
  folder={`academia/users/profiles/${id}`}
  resourceType="image"
  value={image}
  onChange={setImage}
/>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Upload Video</h2>

        <UploadField
          folder="academia/courses/lessons"
          resourceType="video"
          value={video}
          onChange={setVideo}
          maxSizeMB={100}
        />
      </section>

      {image && (
        <pre className="overflow-auto rounded-lg bg-gray-100 p-4 text-sm">
          {JSON.stringify(image, null, 2)}
        </pre>
      )}

      {video && (
        <pre className="overflow-auto rounded-lg bg-gray-100 p-4 text-sm">
          {JSON.stringify(video, null, 2)}
        </pre>
      )}
    </div>
  );
}