import './App.css';
import imagemPaginaNaoExiste from '../../assets/404.png'
import { Link } from 'react-router-dom'

export default function PaginaNaoExiste() {
    return (
        <section className="pagina-erro">
            <img src={imagemPaginaNaoExiste} alt="Página não encontrada" />
            <h1>Página não encontrada</h1>
            <p>Desculpe, a página que você está procurando não existe.</p>
            <Link className="botao-voltar" to="/">Voltar para a página inicial</Link>
        </section>
    )
}