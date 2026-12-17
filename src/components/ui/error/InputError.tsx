import { InputErrorProps } from "@/types";

export default function InputError({ error, className }: InputErrorProps) {
  return error ? <p className={`errortext ${className}`}>{error}</p> : <></>;
}
