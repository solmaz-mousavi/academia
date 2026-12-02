export default function Price({
  purchased = false,
  price,
  discountPercent = 0,
  className,
}: {
  purchased?: boolean;
  price: number;
  discountPercent?: number;
  className?: string;
}) {
  return (
    <div
      className={`bg-turquoise rounded-sm flex justify-center items-center gap-5 ${className}`}
    >
      {purchased ? (
        <p className="text-white text-sm/snug font-bold uppercase">Purchased</p>
      ) : discountPercent ? (
        <p className="text-[#ccc] text-sm/snug line-through font-bold">
          {price} $
        </p>
      ) : (
        <></>
      )}

      {!purchased && (
        <p className="text-white text-base/snug font-bold">
          {(price * (100 - discountPercent)) / 100} $
        </p>
      )}
    </div>
  );
}
