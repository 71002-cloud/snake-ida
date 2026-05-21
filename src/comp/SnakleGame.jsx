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
    const [body, setBody] = useState([[0,0],[0,0]])

    function startPostion() {
        let row = gridInfo[0].row
        let col = gridInfo[0].col

        col = Math.ceil(col / 2)
        row = Math.ceil(row / 2)

        return [row, col]
    }

    function headPostion() {
        setCellInfo(prev => prev.map(cell => cell.y === head[0] && cell.x === head[1] ? {...cell, isHead: true} : {...cell, isHead: false}))
    }

    // Sets the start
    useEffect(() => {
        const Start = startPostion()
        setHead(Start)
    }, [0])

    useEffect(() => {
        headPostion()
        bodyFill()
    }, [head])

    const [score, setScore] = useState(0)
    const [food, setFood] = useState([0, 0])
    useEffect(() => {
        if (!cellInfo.length || !head.length) return

        if (food[0] === head[0] && food[1] === head[1]) {
            setFood([0,0])
            setScore(score+1)
        }

        if (food[0] != 0) return

        function spawnFood() {
            const availableSpawn = cellInfo.filter(cell => cell.isActive === false && cell.isHead === false)

            if (availableSpawn.length <= 0) return

            let pickedSpot = availableSpawn[Math.floor(Math.random() * availableSpawn.length)]
            pickedSpot = [pickedSpot.y, pickedSpot.x]
            setFood(pickedSpot)
        } spawnFood()
    }, [cellInfo, head])

    function foodPostion() {
        setCellInfo(prev => prev.map(cell => cell.y === food[0] && cell.x === food[1] ? {...cell, isFood: true} : {...cell, isFood: false}))
    }

    function bodyFill() {
        const lenghtOfBody = score+1
        const fillBody = body.slice(-lenghtOfBody)
        setCellInfo(prev => prev.map(cell => fillBody.some(pos => cell.y === pos[0] && cell.x === pos[1]) ? { ...cell, isActive: true } : { ...cell, isActive: false }))
    }

    useEffect(() => {
        let newBody = body
        newBody.push(head)
        setBody(newBody)
    }, [head])

    useEffect(() => {
        foodPostion(food)
    }, food)

    //Play the game
    const [direction, setdirection] = useState("String")
    const [started, setStarted] = useState(false)
    useEffect(() => {
        function handleKeyPress(event) {
            if (!started) {
                setStarted(true)
            }

            setdirection(prev => {
                if (event.key === "w") return "North"
                if (event.key === "s") return "South"
                if (event.key === "a") return "West"
                if (event.key === "d") return "East"
                return prev
            })
        }

        document.addEventListener("keydown", handleKeyPress)

        return () => {
            document.removeEventListener("keydown", handleKeyPress)
        }
    }, [gridInfo])

    useEffect(() => {
        if (!started) return

        function move() {
            setHead(prev => {
                const [y, x] = prev

                    if (direction === "North" && y > 1) return [y - 1, x]
                    if (direction === "South" && y < gridInfo[0].row) return [y + 1, x]
                    if (direction === "West" && x > 1) return [y, x - 1]
                    if (direction=== "East" && x < gridInfo[0].col) return [y, x + 1]

                    return prev
            })
        }

        const timeout = setTimeout(move, 800);

        return () => clearTimeout(timeout);
    }, [head, direction, started])

    return (
        <main>
            <p>{score}</p>
            <div className="game-area" style={gridStyle}>
                {makeCells}
            </div>
        </main>
    )
}