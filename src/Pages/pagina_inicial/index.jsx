import './App.css';
import { Link } from 'react-router-dom';

export default function pagina_inicial() {
    return (
        <div className="pagina-inicial">
            <div className="pagina-inicial-conteudo">
                <p className="pagina-inicial-etiqueta">Sabores que deixam momentos especiais</p>
                <h1>Sorveteria Garcia</h1>
                <p>
                    A melhor escolha para quem busca sorvetes cremosos, açaís gelados
                    e combinações cheias de sabor em cada colherada.
                </p>
                <div className="pagina-inicial-acoes">
                    <Link className="botao-principal" to="/cardapio">Ver cardápio</Link>
                    <Link className="botao-secundario" to="/contatos">Falar conosco</Link>
                </div>
            </div>
        </div>
    )
}