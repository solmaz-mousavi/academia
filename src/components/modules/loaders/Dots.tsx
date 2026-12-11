import { ThreeDots } from "react-loader-spinner";

export function Dots({ size = 40 }: { size?: number }) {
  return (
    <ThreeDots
      visible={true}
      height={size}
      width={size}
      color="gray"
      radius="9"
      ariaLabel="three-dots-loading"
      wrapperStyle={{}}
      wrapperClass=""
    />
  );
}
