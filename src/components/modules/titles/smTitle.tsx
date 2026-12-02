export default function SmTitle({ title, className }: { title: string; className?:string }) {
  return (
    <h4 className={`text-black/80 text-lg font-bold text-wrap ${className}`}>{title}</h4>
  );
}
