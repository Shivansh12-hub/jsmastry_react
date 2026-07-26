import { useEffect, useState } from "react";


// #453932  hex color
// rgb(25,41,55)  rgb color



export default function RandomColor() {

    const [typeOfColor, setTypeOfColor] = useState('hex');
    const [color, setColor] = useState('#000000');

    function randomColorUtility(length) {
        return Math.floor(Math.random() * length);

    } 

    const handleHexColor = () => {
        // e.preventDefault();
        const hex = [1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
        let hexColor = '#';
        for (let i = 0; i < 6; i++){
            hexColor += hex[randomColorUtility(hex.length)];
        }
        setColor(hexColor);
    }

    useEffect(() => {
        if (typeOfColor === 'hex')
            handleRGBColor()
        else
            handleHexColor()
    }, [typeOfColor])
    
    const handleRGBColor = () => {
        // e.preventDefault();
        setColor('');
        const randomRGB = () => {
            const R = randomColorUtility(256);
            const G = randomColorUtility(256);
            const B = randomColorUtility(256);

            return `rgb(${R},${G},${B})`;
        }
        setColor(randomRGB());

    }

    return (

        <div style={{
            height: '100vh',
            width: '100vw',
            background: color,
        }}>
            <button onClick={()=>setTypeOfColor('hex')}>Select HEX Color</button>
            <button onClick={()=>setTypeOfColor('rgb')}>Select RGB Color</button>
            <button onClick={typeOfColor === 'hex' ? handleHexColor
                : handleRGBColor
            }>Generate Random Color</button>
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#fff',
                fontSize: '50px',
                marginTop: '50px',
                flexDirection: "column",
                
            }}>

                <h3>{typeOfColor === 'rgb' ? 'RGB Color ' : 'HEX Color '}</h3>
                <br></br>
                <h1>{color}</h1>
            </div>
        </div>

    )
}