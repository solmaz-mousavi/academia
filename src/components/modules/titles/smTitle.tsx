export default function SmTitle({ title, className }: { title: string; className?:string }) {
  return (
    <h4 className={`text-foregound/60 text-lg font-bold text-wrap ${className}`}>{title}</h4>
  );
}
