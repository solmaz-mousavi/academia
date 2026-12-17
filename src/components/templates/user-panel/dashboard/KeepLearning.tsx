import Image from "next/image";
import Link from "next/link";

export default function KeepLearning() {
  return (
    <div className="w-50 shrink-0 bg-primary/8 rounded-md p-5 mt-5 flex-center flex-col">
      <Image
        src="/images/home/logo.png"
        alt="academia"
        width={100}
        height={60}
        sizes="100px"
      />
      <p className="font-semibold">

      Keep Learning!
      </p>
      <p className="description text-xs">

      You are doing great.
      </p>

      <Link href="/courses" className="btn-light px-3 py-1 text-sm font-semibold mt-4">Browse Courses</Link>
    </div>
  );
}
