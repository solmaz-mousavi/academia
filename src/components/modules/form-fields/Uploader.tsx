import InputError from "@/components/ui/error/InputError";
import { UploaderProps } from "@/types";
import { forwardRef } from "react";

const Uploader = forwardRef<HTMLInputElement, UploaderProps>(
  (
    {
      name,
      fileType = "*",
      error,
      placeholder,
      onChange,
      onBlur,
      className = "",
    },
    ref,
  ) => {
    return (
      <div className={`elative pb-4 ${className}`}>
        <input
          ref={ref}
          name={name}
          type="file"
          placeholder={placeholder}
          accept={fileType}
          onChange={onChange}
          onBlur={onBlur}
          className="input border-dashed"
        />

        <InputError error={error} />
      </div>
    );
  },
);

Uploader.displayName = "Uploader";
export default Uploader;
