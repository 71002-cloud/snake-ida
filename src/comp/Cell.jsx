import HeadSnake from "./HeadSnake"
import Food from "./Food"
import Active from "./Active"

export default function Cell(props) {
    const cellStyle = {
        gridRow: `${props.row}`,
        gridColumn: `${props.col}`
        
    }

    return(
        <div style={cellStyle} className="cell">
            {props.isHead && <HeadSnake />}
            {props.isFood && <Food />}
            {props.isActive && <Active />}
            <p>x{props.col} y{props.row} </p>
        </div>
    )
}