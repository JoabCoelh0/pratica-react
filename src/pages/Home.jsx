import Botao from "../components/Botao";
import SaibaMais from "../components/BotaoSaibaMais";
import "../style/Home.css";

function Home(){

    return (
    <>      
        <div className="home-container">
            <h1 className="titulo">
                Transforme suas ideias em realidade
            </h1>
            <span className="subtitulo">
                Soluções digitais modernas para ajudar seu negócio a crescer.
            </span>
            
            <Botao texto="Conheça nossos serviços" onClick={() => alert("Botão clicado!")} />
            
            <SaibaMais />

        </div>
    </>
    )


}


export default Home 