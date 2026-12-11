import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cabecalho from './components/cabecalho'
import Rodape from './components/rodape'
import PaginaInicial from './Pages/pagina_inicial'
import Cardapio from './Pages/cardapio'
import Contatos from './Pages/contatos'
import PaginaNaoExiste from './Pages/paginaNaoExiste'
import './App.css'

export default function App() {
    return (
        <>
        <BrowserRouter>
        <Cabecalho />
        <main className="conteudo">
        <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/cardapio" element={<Cardapio />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="*" element={<PaginaNaoExiste />} />
        </Routes>
        </main>
        <Rodape />
        </BrowserRouter>
        </>
    )
}