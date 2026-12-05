import SubscribeForm from "../../forms/subscribeForm";

export default function Subscribe() {
  return (
    <div className="bg-primary py-7 text-background px-5">
      <div className="container flex flex-wrap justify-between items-center">
        <div>
          <h3 className="text-xl/normal md:text-2xl md:font-bold">
            Newsletter - Stay tune and get the latest update
          </h3>
          <p className="text-sm font-normal">
            Far far away, behind the word mountains
          </p>
        </div>
        <SubscribeForm />
      </div>
    </div>
  );
}
