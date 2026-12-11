import NoData from "@/components/modules/noData/noData";
import { hexco } from "@/configs/fonts";
import { getReactions, getRates ,getUserInfo} from "@/services";
import { redirect } from "next/navigation";
import ReactionThumb from "@/components/templates/userpanel/reaction/ReactionThumb";
import RateThumb from "@/components/templates/userpanel/reaction/RateThumb";

export default async function Activities() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }

  const reactions = await getReactions();
  const rates = await getRates();

  return (
    <div className="container py-10" data-aos="fade-in">
      <h2
        className={`${hexco.className} text-foreground/80 text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
      >
        My Reaction:
      </h2>
      <p>
        Manage your reactions {"("}like / dislike{")"} for documents.
      </p>

      {reactions.length > 0 ? (
        <div className="card bg-background">
          {reactions.map((item) => (
            <ReactionThumb
              key={item._id}
              title={item.document.title}
              documentID={item.documentID}
              documentName={item.documentName}
              reaction={item.reaction}
              updatedAt={item.updatedAt}
            />
          ))}
        </div>
      ) : (
        <NoData className="*:text-white!" />
      )}

      <h2
        className={`${hexco.className} text-foreground/80 text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
      >
        My Rates:
      </h2>
      <p>Manage your scores for documents.</p>
      {rates.length > 0 ? (
        <div className="card bg-background">
          {rates.map((item) => (
            <RateThumb
              key={item._id}
              title={item.document.title}
              documentID={item.documentID}
              documentName={item.documentName}
              score={item.score}
              updatedAt={item.updatedAt}
            />
          ))}
        </div>
      ) : (
        <NoData className="*:text-white!" />
      )}
    </div>
  );
}
