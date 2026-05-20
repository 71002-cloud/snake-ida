import { use, useEffect, useState } from "react"
import Cell from "./Cell"

export default function SnakeGame(props) {
    const [gridInfo, setGridInfo] = useState([props]) // {row: y, col: x}

    // Style for game-area
    const gridStyle = {
        display: "grid",
        gridTemplateRows: `repeat(${gridInfo[0].row} 1fr)`,
        gridTemplateColumns: `repeat(${gridInfo[0].col} 1fr)`
    }

    // Makes the cells for game-area
    const [cellInfo, setCellInfo] = useState([])
    useEffect(() => {
        let newCellInfo = []
        for (let y = 1; y <= gridInfo[0].row; y++) {
            for (let x = 1; x <= gridInfo[0].col; x++) {
                let cell = {
                    x: x,
                    y: y,
                    isActive: false,
                    isHead: false,
                    isFood: false,
                    id: [y, x]
                }

                newCellInfo.push(cell)
            }
        }
        setCellInfo(newCellInfo)
    }, [0])

    const makeCells = cellInfo.map(cell => {
        return (
            <Cell key={cell.id.join("-")} row={cell.y} col={cell.x} isHead={cell.isHead} isActive={cell.isActive} isFood={cell.isFood} /> 
        )
    })

    // The snake
    const [head, setHead] = useState([0, 0])

    function startPostion() {
        let row = gridInfo[0].row
        let col = gridInfo[0].col

        col = Math.ceil(col / 2)
        row = Math.ceil(row / 2)

        return [row, col]
    }

    function headPostion(headCords) {
        setCellInfo(prev => prev.map(cell => cell.y === headCords[0] && cell.x === headCords[1] ? {...cell, isHead: true} : {...cell, isHead: false}))
    }

    // Sets the start
    useEffect(() => {
        const Start = startPostion()
        setHead(Start)
    }, [0])

    useEffect(() => {
        headPostion(head)
    }, [head])

    const [score, setScore] = useState([0])
    const [food, setFood] = useState([0, 0])
    useEffect(() => {
        if (!cellInfo.length || !head.length) return
        if (food[0] != 0) return

        function spawnFood() {
            const availableSpawn = cellInfo.filter(cell => cell.isActive === false && cell.isHead === false)

            if (availableSpawn.length <= 0) return

            let pickedSpot = availableSpawn[Math.floor(Math.random() * availableSpawn.length)]
            pickedSpot = [pickedSpot.y, pickedSpot.x]
            setFood(pickedSpot)
        } spawnFood()
    }, [cellInfo, head])

    function foodPostion(foodCords) {
        setCellInfo(prev => prev.map(cell => cell.y === foodCords[0] && cell.x === foodCords[1] ? {...cell, isFood: true} : {...cell, isFood: false}))
    }

    useEffect(() => {
        foodPostion(food)
    }, food)

    //Play the game
    useEffect(() => {
        function handleKeyPress(event) {
            setHead(prev => {
                const [y, x] = prev

                if (event.key === "w" && y > 1) return [y - 1, x]
                if (event.key === "s" && y < gridInfo[0].row) return [y + 1, x]
                if (event.key === "a" && x > 1) return [y, x - 1]
                if (event.key === "d" && x < gridInfo[0].col) return [y, x + 1]

                return prev
            })
        }
w
        document.addEventListener("keydown", handleKeyPress)

        return () => {
            document.removeEventListener("keydown", handleKeyPress)
        }
    }, [gridInfo])

    return (
        <main>
            <p>{score}</p>
            <div className="game-area" style={gridStyle}>
                {makeCells}
            </div>
        </main>
    )
}