import './App.css'

import {NavLink} from 'react-router-dom'

export default function cabecalho() {
    return (
        <header className="cabecalho" >
            <NavLink to="/" className="logo" end>
            <h1>Sorveteria Garcia</h1>
            </NavLink>
            <nav className="navegacao" aria-label="Menu Principal"> 
               <NavLink to="/" end>Início</NavLink>
                <NavLink to="/cardapio">Cardápio</NavLink>
                <NavLink to="/contatos">Contatos</NavLink> 
            </nav>
        </header>
    )
}