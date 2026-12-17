import { Oval } from "react-loader-spinner";

export function OvalLoader({ size = 40 }: { size?: number }) {
  return (
    <Oval
      height={size}
      width={size}
      color="gray"
      wrapperStyle={{}}
      wrapperClass=""
      visible={true}
      ariaLabel="oval-loading"
      secondaryColor="#aaa"
      strokeWidth={3}
      strokeWidthSecondary={3}
    />
  );
}
