import "../style/Navegacao.css"

function Navegacao() {
    return (
        <div className="navegacao-container">
            <div className="logo">
                <img src="../../public/Logo Tecnovafuturista em Azul e Ciano.png" alt="Logo" />
            </div>

            <nav className="navegacao">
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/sobre">Sobre</a></li>
                    <li><a href="/contato">Serviços</a></li>
                    <li><a href="/contato">Depoimentos</a></li>
                    <li><a href="/contato">Contato</a></li>
                </ul>
            </nav>

            <div className="botao-fale-conosco">
                <a href="/contato" className="botao">Fale Conosco</a>
            </div>
        </div>
    )
}


export default Navegacao

