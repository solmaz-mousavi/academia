import React from 'react'

export default function AddScore() {

		 const stars = [1, 2, 3, 4, 5];
  const [score, setScore] = useState(0);
  useEffect(() => {}, [score]);
  return (
    <div className="academia-add-score-container">
      <div className="academia-comment-title">
        <h3>score the course:</h3>
      </div>

      <div className="academia-add-score">
        {stars.map((item, index) => {
          if (item <= score) {
            return (
              <FaStar
                className="score-icon animate__animated animate__swing"
                key={item}
                onClick={() => setScore(index + 1)}
              />
            );
          } else {
            return (
              <FaRegStar
                className="score-icon animate__animated animate__swing"
                key={item}
                onClick={() => setScore(index + 1)}
              />
            );
          }
        })}
        <p className="score"> ( {score} )</p>
      </div>
    </div>
	
}





.academia-add-score-container {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #ccc;
  .academia-add-score {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    gap: 5px;
    color: $academia-color;
    padding: 20px;
    .score-icon {
      width: 30px;
      height: 30px;
      cursor: pointer;
    }
    .score {
      margin-left: 30px;
    }
  }
}

@media screen and (max-width: 576px) {
  .academia-add-score-container {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
  }
}



