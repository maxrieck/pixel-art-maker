import React, { useState, useEffect } from 'react'
import './PixelArt.css'

interface PixelGridProps {
    selectedColor: string,
    gridSize: number,
}

const PixelGrid:React.FC<PixelGridProps> = ({selectedColor, gridSize}) => {

    const [pixels, setPixels] = useState<string[]>([])
    const [isDrawing, setIsDrawing] = useState<boolean>(false)

 
    useEffect(() => {
        setPixels(Array(gridSize * gridSize).fill('#ffffff'))
    }, [gridSize])

    const paintPixel = (index: number) => {
        setPixels((pixel) => 
            pixel.map((color, i) => (i === index) ? selectedColor : color)
        )
    }

    // as being clicked
    const handleMouseDown = (index:number) => {
        paintPixel(index)
        setIsDrawing(true)
    }

    //mouse hover over element
    const handleMouseEnter = (index: number) => {
        if(isDrawing) paintPixel(index)
    }

    // not clicked anymore
    const handleMouseUp = () => {
        setIsDrawing(false)
    }

  return (
    <div className='pixelGrid'
        style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`
        }}
        onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
    >
        {pixels.map((color, index) => (
            <div
                className='pixel'
                style = {{backgroundColor: color}}
                key={index}
                onMouseDown={() => handleMouseDown(index)}
                onMouseEnter={() => handleMouseEnter(index)}
            ></div>
        ))}

    </div>
  )
}

export default PixelGrid