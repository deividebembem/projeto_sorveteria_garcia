import './App.css';
import imagemAcai from '../../assets/acai.jfif';
import imagemPicole from '../../assets/picole.jfif';
import imagemSorvete from '../../assets/sorvete.avif';

export default function cardapio(){
    return (
        <div className="pagina-cardapio">
            <header className="cardapio-cabecalho">
                <p className="cardapio-etiqueta">Sabores frescos todos os dias</p>
                <h1>Nosso Cardápio</h1>
                <p className="preco-kilo">Sorvete e açaí — R$ 6,99/100g</p>
                <p className="preco-picole">Picolés — R$ 2,50 uni</p>
            </header>

            <section className="destaques-cardapio" aria-label="Nossos produtos">
                <article className="produto-card produto-acai">
                    <img src={imagemAcai} alt="Açaí servido no copo" loading="lazy" />
                    <h2>Açaí</h2>
                </article>
                <article className="produto-card produto-picole">
                    <img src={imagemPicole} alt="Picolé" loading="lazy" />
                    <h2>Picolé</h2>
                </article>
                <article className="produto-card produto-sorvete">
                    <img src={imagemSorvete} alt="Sorvete de morango" loading="lazy" />
                    <h2>Sorvete</h2>
                </article>
            </section>

            <div className="categorias-cardapio">
                <section className="categoria">
                    <h2>Açaís</h2>
                    <ul>
                        <li>Tradicional</li>
                        <li>Sem açúcar</li>
                        <li>Com banana</li>
                        <li>Com morango</li>
                    </ul>
                </section>

                <section className="categoria">
                    <h2>Sorvetes</h2>
                    <ul>
                        <li>Flocos</li>
                        <li>Chocolate africano</li>
                        <li>Morango</li>
                        <li>Coco sem açúcar</li>
                        <li>Maracujá</li>
                    </ul>
                </section>

                <section className="categoria">
                    <h2>Guloseimas</h2>
                    <ul>
                        <li>Granola</li>
                        <li>Gotas de chocolate</li>
                        <li>Jujuba</li>
                        <li>Jujuba azeda</li>
                        <li>Fini banana</li>
                        <li>Fini beijinho</li>
                        <li>Fini dentinho</li>
                        <li>Brigadeiro</li>
                        <li>Beijinho</li>
                    </ul>
                </section>

                <section className="categoria">
                    <h2>Caldas</h2>
                    <ul>
                        <li>Chocolate</li>
                        <li>Morango</li>
                        <li>Limão</li>
                        <li>Maracujá</li>
                        <li>Nutella</li>
                        <li>Doce de leite</li>
                    </ul>
                </section>

                <section className="categoria">
                    <h2>Sabores dos picolés</h2>
                    <ul>
                        <li>Chocolate</li>
                        <li>Chocolate africano</li>
                        <li>Morango</li>
                        <li>Limão</li>
                        <li>Maracujá</li>
                        <li>Flocos</li>
                        <li>Cupuaçu</li>
                        <li>Abacaxi</li>
                        <li>Milho</li>
                    </ul>
                </section>
            </div>
        </div>
    )
    
}