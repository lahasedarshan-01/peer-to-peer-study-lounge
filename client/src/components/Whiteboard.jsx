import { useEffect, useRef } from "react";
import socket from "../socket";

function Whiteboard() {

    const canvasRef = useRef(null);

    useEffect(() => {

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let drawing = false;

        const start = (e) => {

            drawing = true;

            ctx.beginPath();

            ctx.moveTo(e.offsetX, e.offsetY);

        };

        const clearBoard = () => {

    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0,0,canvas.width,canvas.height);

    socket.emit("clear_board");

}
        const draw = (e) => {
            

            if (!drawing) return;
            console.log("Drawing...");

            ctx.lineWidth = 3;
            ctx.lineCap = "round";

            ctx.lineTo(e.offsetX, e.offsetY);

            ctx.stroke();

            socket.emit("draw", {

                x: e.offsetX,
                y: e.offsetY

            });

        };

        const stop = () => {

            drawing = false;

        };

        canvas.addEventListener("mousedown", start);
        canvas.addEventListener("mousemove", draw);
        canvas.addEventListener("mouseup", stop);

        socket.on("draw", (data) => {

            ctx.lineWidth = 3;
            ctx.lineCap = "round";

            ctx.lineTo(data.x, data.y);

            ctx.stroke();

        });
        socket.on("clear_board", () => {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

});

    }, []);
const clearBoard = () => {

    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    socket.emit("clear_board");

};
    return (

<div>

<h2>📝 Whiteboard</h2>

<canvas
    ref={canvasRef}
    width={560}
    height={400}
    className="board"
/>

<button className="board-btn" onClick={clearBoard}>
    🗑 Clear Board
</button>

</div>

);

}

export default Whiteboard;