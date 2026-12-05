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
      className={`bg-primary rounded-sm flex justify-center items-center gap-5 ${className}`}
    >
      {purchased ? (
        <p className="text-background/60 text-sm font-bold uppercase">Purchased</p>
      ) : discountPercent ? (
        <p className="text-background/60 text-sm font-bold line-through">
          {price} $
        </p>
      ) : (
        <></>
      )}

      {!purchased && (
        <p className="text-background text-base/snug font-bold">
          {(price * (100 - discountPercent)) / 100} $
        </p>
      )}
    </div>
  );
}
