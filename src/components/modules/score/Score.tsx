import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function Score({ score }: { score: number }) {
  const stars = [1, 2, 3, 4, 5];
	
  return (
    <div className="flex items-center">
      {stars.map((item, index) => {
        if (item <= score) {
          return <FaStar className="text-turquoise text-sm" key={index} />;
        } else if (item < score + 1) {
          return <FaStarHalfAlt className="text-turquoise text-sm" key={index} />;
        } else {
          return <FaRegStar className="text-turquoise text-sm" key={index} />;
        }
      })}
			<p className="text-turquoise text-sm ml-1">{"("} {score} {")"}</p>
    </div>
  );
}
