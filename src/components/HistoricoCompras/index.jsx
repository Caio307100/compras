import Card from "../Card"

const estiloH2 = {
    "marginLeft" : "30px",
    "textDecoration" : "underline",
    "paddingBottom" : "30px"
}
const estiloDiv = {
    "width" : "fit-content"
}
const historicoCompras = [
    {
        produto: "Teclado Mecânico",
        dataCompra: "20/11/2026"
    },
    {
        produto: "Mouse Gamer",
        dataCompra: "22/11/2026"
    },
    {
        produto: "Headset",
        dataCompra: "25/11/2026"
    }
]

function HistoricoCompras() {
    return(
        <div>
            <h2 style={estiloH2}>Historico de compras</h2>
            <div style={estiloDiv}>
                {historicoCompras.map(compra => (
                    <Card nome={compra.produto} descrisao={`Data:${compra.dataCompra}`}/>
                ))}
            </div>
        </div>
    )
}
export default HistoricoCompras