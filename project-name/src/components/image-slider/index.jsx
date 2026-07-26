
import { useEffect, useState } from "react"
import {BsArrowLeftCircleFill, BsArrowRightCircleFill} from  'react-icons/bs'
import './styles.css'

export default function ImageSlider({ url, limit = 5, page =1 }) {
    
    const [image, setImage] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [errorMsg, setErrorMsg] = useState(null);
    const [loading, setLoading] = useState(false);


    async function fetchImages(getUrl) {
        try {
            setLoading(true)
            const responce = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
            const data = await responce.json();
            if (data) {
                setImage(data);
                setLoading(false);
            }
        } catch (e) {
            setErrorMsg(e.message);
            setLoading(false)
        }
    }
    useEffect(() => {
        if (url !== '') {
            fetchImages(url);
        }
    }, [url]);
    
    console.log(image);

    if (loading) {
        return (
            <div>Loading data please wait!!!</div>
        )
    }

    if (errorMsg !== null) {
        return (
            <div>Error Occured !!! {errorMsg}</div>
        )
    }


    return (
        <div className="container">
            <BsArrowLeftCircleFill className="arrow arrow-left" />
            {
                image && image.length ?
                    image.map((imageItem) => (
                        <img
                            key={imageItem.id}
                            src={imageItem.download_url}
                            alt={imageItem.download_url}
                            className="current-image"
                        />
                    ))
                : null
            }
            <BsArrowRightCircleFill className="arrow arrow-right" />
            <span className="circle-indicator">
                {image && image.length
                    ? image.map((_, index) => (
                        <button key={index} className="current-indicator"></button>
                    ))
                    :null
            }
            </span>
        </div>
    )

}