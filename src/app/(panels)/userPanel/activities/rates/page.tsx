import { RateThumb } from "@/components/templates/userpanel";
import { getRates } from "@/services/activity/rate.service";

export default async function Rates() {
  const rates = await getRates();
  return (
    <div>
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
  );
}
