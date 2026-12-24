import SmTitle from "@/components/modules/titles/SmTitle";
import { aboutIntro } from "@/data/intro";

export default function AboutIntro() {
  return (
    <div className="w-full flex justify-center gap-3">
      {aboutIntro &&
        aboutIntro.map((item) => (
          <div key={item.id} className="card-solid flex items-center flex-col px-10 py-5">
            <item.icon className="size-18 p-4 rounded-full bg-primary/10 text-primary" />
            <SmTitle title={item.title} className="pt-3 text-center" />
            <p className="description pt-3 text-center">{item.desc}</p>
          </div>
        ))}
    </div>
  );
}
