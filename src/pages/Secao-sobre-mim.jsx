import "./../style/Secao-sobre-mim.css"
import Botao from "../components/Botao";

function SobreMim(){
    return(
        <div className="sobre-mim">

            <div className="sobre-mim-conteudo">   
            
                <div className="sobre-mim-container">

                    <div className="sobre-mim-texto">
                        <h1>Sobre <span style={{color: '#007bff'}} >nós</span></h1>
                        <p>
                            A TechNova é uma empresa apaixonada por tecnologia, criada para transformar ideias em soluções digitais inovadoras e eficientes.
                        </p>
                        <p>
                            Nosso compromisso é oferecer qualidade, performance e um atendimento próximo em todas as etapas.
                        </p>
                    </div>

                    <div className="sobre-mim-botao">
                        <Botao texto="Conheça mais sobre" />
                    </div>

                </div>
            
                <div className="sobre-mim-image">
                    <img src="../../public/Escritório TechNova com Neon Azul.png" />
                </div>  
            
            </div>
        </div>
    )
}

export default SobreMim;