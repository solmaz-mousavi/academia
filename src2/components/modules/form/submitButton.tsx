export default function SubmitButton({
  title,
  isPending,
}: {
  title: string;
  isPending: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="w-full bg-turquoise text-white rounded-sm mt-5 py-4 cursor-pointer text-sm uppercase font-bold"
    >
      {title}
    </button>
  );
}
