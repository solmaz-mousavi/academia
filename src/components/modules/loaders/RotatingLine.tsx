import { RotatingLines } from "react-loader-spinner";

export function RotatingLine({ size = 40 }: { size?: number }) {
  return (
    <RotatingLines
      visible={true}
      height={size}
      width={size}
      color="grey"
      strokeWidth="5"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
      wrapperStyle={{}}
      wrapperClass=""
    />
  );
}
