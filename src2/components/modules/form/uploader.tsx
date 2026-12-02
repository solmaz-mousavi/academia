export default function Uploader({
  name,
  fileType = "*",
  error,
  placeholder,
}: {
  name: string;
  fileType?: string;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="relative pb-4">
      <label htmlFor={name} className="text-sm text-gray-dark">
        {placeholder}
      </label>
      <input
        type="file"
        name={name}
        id={name}
        placeholder={placeholder}
        accept={fileType}
        className="block w-full px-5 py-3 border border-turquoise border-dashed rounded-sm bg-[#e6e6e6]/90 focus:border-[#e6e6e6] text-sm text-gray-dark"
      />

      {error && <p className="text-red-600 text-sm font-light">{error}</p>}
    </div>
  );
}
