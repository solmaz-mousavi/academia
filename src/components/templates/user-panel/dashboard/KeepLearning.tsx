import Image from "next/image";
import Link from "next/link";

export default function KeepLearning({className}:{className?:string}) {
  return (
    <div className={`w-50 shrink-0 bg-primary/8 rounded-md p-5 mt-5 flex-center flex-col ${className}`}>
      <div className="relative w-40 h-25">

      <Image
        src="/images/home/logo.png"
        alt="academia"
        fill
        sizes="160px"
        loading="eager"
        />
        </div>
      <p className="font-semibold">

      Keep Learning!
      </p>
      <p className="description text-xs">

      You are doing great.
      </p>

      <Link href="/courses" className="btn-background bg-pure-background px-3 py-1 text-sm font-semibold mt-4">Browse Courses</Link>
    </div>
  );
}
