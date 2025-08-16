import { useState } from "react";
import RateStar from "./rate-star.component";

const ratingsFeedback = {
    1: "Poor",
    2: "Okay",
    3: "Good",
    4: "Very Good",
    5: "Excellent" 
}

const Rating = () => {
  const numberOfStars = 5;
  const [stars, setStars] = useState(new Array(numberOfStars).fill(false));
  const [selected, setSelected] = useState(-1);

  const handleMouseOver = (idx) => {
    updateStars(idx);
  };

  const handleMouseLeave = () => {
    updateStars(selected);
  }

  const handleClick = (idx) => {
    setSelected(idx);
    updateStars(idx);
  }

  const updateStars = (idx) => {
    const newStar = new Array(numberOfStars).fill(false);
    for(let i = 0; i <= idx; i++) {
        newStar[i] = true;
    }

    setStars(newStar);
  }

  return (
    <div className="w-96 h-60 p-10 border border-black">
      <h2 className="font-bold text-black">Rate your experience</h2>
      <span className="text-sm">Click on stars to rate from 1 to 5</span>
    
      <div className="pt-10 w-full flex justify-center">
          <div className="flex w-3/5 justify-between">
              {
                  stars.map((state, idx) => (
                      <RateStar 
                          key={idx} 
                          idx={idx} 
                          isHovered={state} 
                          handleMouseOver={handleMouseOver} 
                          handleMouseLeave={handleMouseLeave}
                          handleClick={handleClick}
                      />
                  ))
              }
          </div>
      </div>
      
      <div className="pt-5">
          <h3 className="font-bold">
              {
                  ratingsFeedback[stars.filter((star) => star).length] ?? ""
              }
              <span>{ stars.filter((star) => star).length ? ` (${stars.filter((star) => star).length}/${numberOfStars})` : "" }</span>
          </h3>
      </div>
    </div>
  );
};

export default Rating;
