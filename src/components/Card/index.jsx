import { useState } from "react"
import "./style.css"

function Card(props) {
    const descrisao= props.descrisao ? <p>{props.descrisao}</p> : ""
    return(
        <div className="card">
            <h3>{props.nome} {descrisao}</h3>
        </div>
    )
}
export default Card