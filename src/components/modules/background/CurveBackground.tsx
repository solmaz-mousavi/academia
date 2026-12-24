import Curve1 from "./Curve1";

export default function CurveBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="aspect-square w-[150%] bg-primary/10 rounded-full absolute -bottom-[20%] -right-[70%]" />
      <div className="aspect-square w-[20%] bg-primary/10 rounded-full absolute bottom-[50%] right-[50%]" />
      <div className="w-[150%] h-full bg-primary/10 rounded-full absolute -bottom-[50%] -right-[50%]" />
      <Curve1 className="absolute right-0 bottom-0 min-w-1/2 max-w-full" color="#1eb2a61c" />
    </div>
  );
}
