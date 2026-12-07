import "../style/Home.css"; 

import Botao from "../components/Botao";
import SaibaMais from "../components/BotaoSaibaMais";
import Navegacao from "../components/Navegacao";
import BarraDestaques from "./barra-destaques";
import SobreMim from "./secao-sobre-mim";
import SecaoServicos from "./Secao-servicos";
import Depoimentos from "./Secao-depoimentos"
import Contato from "./Secao-contato";
import Footer from "./Footer";


function Home(){

    return (
        <>  
            <div className="home-background">

                <div className="home-container">
                    <Navegacao />
                    
                    <div className="home-content">
                        <h1 className="titulo">
                            Transforme suas ideias em  <span style={{ color: "#00A1FC" }}>realidade</span>
                        </h1>
                        <span className="subtitulo">
                            Soluções digitais modernas para ajudar seu negócio a crescer.
                        </span>
                        <div className="botoes-container">
                            <Botao texto="Conheça nossos serviços" onClick={() => alert("Botão clicado!")}  /> 

                            <SaibaMais />
                        </div>
                    </div>
                

            </div>
            </div>

            <BarraDestaques />
            
            <SobreMim />
            
            <SecaoServicos />

            <Depoimentos />

            <Contato />

            <Footer />
        </>
    )
}


export default Home 