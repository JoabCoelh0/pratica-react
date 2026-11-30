import Botao from "../components/Botao";
import SaibaMais from "../components/BotaoSaibaMais";
import Navegacao from "../components/Navegacao";
import "../style/Home.css";


function Home(){

    return (
    <>      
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
                    <Botao texto="Conheça nossos serviços" onClick={() => alert("Botão clicado!")} />

                    <SaibaMais />
                </div>
            </div>
            

        </div>
    </>
    )


}


export default Home 