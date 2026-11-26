import "./style.css"
import Carrinho from "./components/Carrinho"
import ListaDesejos from "./components/ListaDesejos"
import HistoricoCompras from "./components/HistoricoCompras"

function App() {
  return (
    <>
      <header>
        <h1>Compras</h1>
      </header>
      <main>
        <Carrinho/>
        <ListaDesejos/>
        <HistoricoCompras/>
      </main>
    </>
  )
}

export default App
