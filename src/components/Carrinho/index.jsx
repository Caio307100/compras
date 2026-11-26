import Card from "../Card"

const estiloH2 = {
    "marginLeft" : "30px",
    "textDecoration" : "underline"
}
const estiloDiv = {
    "width" : "fit-content"
}
const carrinho = [
    {
        nome: "Teclado Mecânico",
        preco: 249.90
    },
    {
        nome: "Mouse Gamer",
        preco: 129.90
    },
    {
        nome: "Headset",
        preco: 189.90
    }
]
function Carrinho() {
    return(
        <div>
            <h2 style={estiloH2}>Carrinho</h2>
            <div style={estiloDiv}>
                {carrinho.map(produto => (
                    <Card nome={produto.nome} descrisao={`Preço:${produto.preco}`}/>
                ))}
            </div>
        </div>
    )
}
export default Carrinho