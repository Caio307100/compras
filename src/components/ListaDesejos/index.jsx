import Card from "../Card"

const estiloH2 = {
    "marginLeft" : "30px",
    "textDecoration" : "underline",
    "textAlign" : "center",
    "height" : "fit-content"
}
const estiloDiv = {
    "width" : "fit-content"
}
const listaDesejos = [
    {
        produto: "PlayStation 5"
    },
    {
        produto: "Monitor Ultrawide"
    },
    {
        produto: "Cadeira Gamer"
    }
]

function ListaDesejos() {
    return(
        <div>
            <h2 style={estiloH2}>Lista de desejos</h2>
            <div style={estiloDiv}>
                {listaDesejos.map(desejo => (
                    <Card nome={desejo.produto}/>
                ))}
            </div>
        </div>
    )
}
export default ListaDesejos