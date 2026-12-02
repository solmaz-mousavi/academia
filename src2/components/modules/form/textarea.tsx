export default function Textarea({
	name,
	defaultValue = "",
	error,
	placeholder,
}: {
	name: string;
	defaultValue: string | undefined;
	error?: string;
	placeholder?: string;
}) {
	return (
		<div className="relative pb-4">
			<textarea
				placeholder={placeholder}
				name={name}
				defaultValue={defaultValue}
				className="w-full h-20 outline-0 border border-turquoise rounded-sm py-2.5 px-5 bg-[#e6e6e6]/90 transition focus:border-[#e6e6e6] text-sm text-[#555]"
			/>
			{error && <p className="text-red-600 text-sm font-light">{error}</p>}
		</div>
	);
}
