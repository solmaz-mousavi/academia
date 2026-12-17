import { ScoreProps } from "@/types";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function Score({ score, className = "" }: ScoreProps) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`flex items-center ${className}`}>
      {stars.map((item, index) => {
        if (item <= score) {
          return <FaStar className="text-primary size-4" key={index} />;
        } else if (item < score + 1) {
          return <FaStarHalfAlt className="text-primary size-4" key={index} />;
        } else {
          return <FaRegStar className="text-primary size-4" key={index} />;
        }
      })}
      <p className="text-primary text-sm ml-1">
        {"("} {score} {")"}
      </p>
    </div>
  );
}
