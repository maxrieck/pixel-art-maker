import React from 'react'
import './PixelArt.css'

interface SelectorProps {
    grid: number,
    setGrid: (value: number) => void,
    color: string,
    setColor: (value: string) => void,
}

const Selector:React.FC<SelectorProps> = ({ grid, color, setColor, setGrid}) => {


  return (

    <div className='selector'>
        <select name="grid" id="grid"
            value={grid} onChange={e => setGrid(Number(e.target.value))}
        >
            <option value="">Select Grid Size</option>
            {[8, 16, 24, 32].map((size) => (
                <option value={size}>{size} x {size}</option>
            ))}
        </select>

        <input
            type='color' value={color}
            onChange = {e => setColor(e.target.value)}
        />

    </div>

  )
}

export default Selector