import depoimentos from "../data/depoimentos";
import { useState } from "react";
import "../style/Depoimentos.css";

function Depoimentos() {

    const [slide, setSlide] = useState(0);

    function proximo() {
        setSlide(prev => Math.min(prev + 1, depoimentos.length - 1));
    }

    function anterior() {
        setSlide(prev => Math.max(prev - 1, 0));
    }

    return (
        <div className="depoimentos-container">
            <div className="depoimentos-titulo">
                <h1>O que os <span>clientes</span> clientes dizem</h1>
            </div>
            
            

            <div className="slider-viewport">
                <button className="btn-anterior" 
                                onClick={anterior}>
                                &#10094;
                </button>

                <button className="btn-proximo" onClick={proximo}>
                                &#10095;
                </button>
                <div className="slider-track" style={{ transform: `translateX(-${slide * 100}%)`
    }}>

                    {depoimentos.map((cliente) => (
                        <div className="card" key={cliente.id}>
                            <img src={cliente.foto} alt={cliente.nome} />

                            <div className="text-card">
                                <h3>{cliente.nome}</h3>
                                <span>{cliente.profissao}</span>
                                <p>{cliente.mensagem}</p>
                            </div>
                        </div>
                    ))}

                </div>

                
            </div>

             
        </div>
    );
}

export default Depoimentos;