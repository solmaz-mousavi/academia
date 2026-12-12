import { ReactionThumb } from "@/components/templates/userpanel";
import { getReactions } from "@/services/activity/reaction.service";

export default async function Reactions() {
  const reactions = await getReactions();
  return (
    <div>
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
  );
}
