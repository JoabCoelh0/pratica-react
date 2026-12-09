import depoimentos from "../data/depoimentos";
import { useState } from "react";
import "../style/Depoimentos.css";

function Depoimentos() {
  const [slide, setSlide] = useState(0);

  // Avança 1, mas trava no último depoimento
  function proximo() {
    setSlide((prev) => Math.min(prev + 1, depoimentos.length - 1));
  }

  // Volta 1, mas trava no primeiro depoimento
  function anterior() {
    setSlide((prev) => Math.max(prev - 1, 0));
  }

  const atual = depoimentos[slide];

  return (
    <section className="depoimentos">
      <dev className="content-depoimentos">
        <h2>
          O que nossos <span className="destaque">clientes</span> dizem
        </h2>
        <p className="subtitulo">Depoimentos de quem já confia no nosso trabalho.</p>

        <div className="carrossel">
          <button className="seta" onClick={anterior} aria-label="Depoimento anterior">
            ←
          </button>

          <div className="card">
            <p className="texto">“{atual.mensagem}”</p>

            <div className="autor">
              <img src={atual.foto} alt={atual.nome} className="avatar" />
              <div>
                <strong>{atual.nome}</strong>
                <span>{atual.profissao}</span>
              </div>
            </div>
          </div>

          <button className="seta" onClick={proximo} aria-label="Próximo depoimento">
            →
          </button>
        </div>

        <div className="dots">
          {depoimentos.map((_, index) => (
            <button
              key={index}
              className={index === slide ? 'dot ativo' : 'dot'}
              onClick={() => setSlide(index)}
              aria-label={`Ir para o depoimento ${index + 1}`}
            />
          ))}
        </div>
      </dev>
    </section>
  );
}


export default Depoimentos;