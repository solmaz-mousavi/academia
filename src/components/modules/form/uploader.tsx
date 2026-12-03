import { forwardRef } from "react";

type UploaderProps = {
  name: string;
  fileType?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
};

const Uploader = forwardRef<HTMLInputElement, UploaderProps>(
  ({ name, fileType = "*", error, placeholder, onChange, onBlur }, ref) => {
    return (
      <div className="relative pb-4">
        {/* <label htmlFor={name} className="text-sm text-gray-dark">
        {placeholder}
      </label> */}
        <input
          ref={ref}
          name={name}
          type="file"
          placeholder={placeholder}
          accept={fileType}
          onChange={onChange}
          onBlur={onBlur}
          className="w-full px-5 py-3 border border-grayForeground border-dashed rounded-sm bg-grayBackground/50 focus:border-primary text-sm text-foreground"
        />

        {error && <p className="text-red-600 text-sm font-light">{error}</p>}
      </div>
    );
  },
);

Uploader.displayName = "Uploader";
export default Uploader;
