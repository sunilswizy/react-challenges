import { FaStar } from "react-icons/fa";

const RateStar = ({idx, isHovered, handleMouseOver, handleMouseLeave, handleClick }) => {
    return (
        <FaStar
            className={`${isHovered ? "text-yellow-200" : "text-black"} cursor-pointer`}
            onMouseOver={() => handleMouseOver(idx)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(idx)}
        />
    );
};

export default RateStar;
