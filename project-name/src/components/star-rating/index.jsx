import { useState } from 'react'
import {FaStar} from 'react-icons/fa'
import './style.css';


export default function StarRating({ noOfStars = 5 }) {

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    function handleOnClick(getCurrentIndex) {
        setRating(getCurrentIndex);
    }

    function handleOnMoceMove(getCurrentIndex) {
        setHover(getCurrentIndex);
    }

    function handleOnMoceLeave() {
        setHover(rating);
    }

    return (
        <div className="star-rating">
            {
                [...Array(noOfStars)].map((_, index) => {
                    index+=1
                    return <FaStar
                        key={index}
                        className={index <= (hover || rating) ? 'active' : 'inactive'}
                        onClick={() => handleOnClick(index)}
                        onMouseMove={() => handleOnMoceMove(index)}
                        onMouseLeave={() => handleOnMoceLeave()}
                        size={40}
                    />
                })
            }
        </div>
    )
}