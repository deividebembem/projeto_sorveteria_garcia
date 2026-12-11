import './App.css'

export default function contatos() {
    const telefone = '5571999999999'
    const mensagem = encodeURIComponent('Olá! Gostaria de fazer um pedido na Sorveteria Garcia.')

    return (
        <div className="pagina-contatos">
            <section className="contatos-apresentacao">
                <p className="contatos-etiqueta">Fale com a gente</p>
                <h1>Vamos adoçar seu dia?</h1>
                <p>
                    Tire dúvidas, consulte os sabores disponíveis ou fale com a equipe
                    da Sorveteria Garcia pelo canal que preferir.
                </p>
            </section>

            <section className="contatos-lista" aria-label="Canais de atendimento">
                <a
                    className="contato-cartao contato-whatsapp"
                    href={`https://wa.me/${telefone}?text=${mensagem}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <span className="contato-icone" aria-hidden="true">W</span>
                    <span>
                        <strong>WhatsApp</strong>
                        <small>(71) 99999-9999</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>

                <a
                    className="contato-cartao"
                    href="https://www.instagram.com/sorveteriagarcia/"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span className="contato-icone" aria-hidden="true">IG</span>
                    <span>
                        <strong>Instagram</strong>
                        <small>@sorveteriagarcia</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>

                <a className="contato-cartao" href="mailto:contato@sorveteriagarcia.com.br">
                    <span className="contato-icone" aria-hidden="true">@</span>
                    <span>
                        <strong>E-mail</strong>
                        <small>contato@sorveteriagarcia.com.br</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>
            </section>
        </div>
    )
}