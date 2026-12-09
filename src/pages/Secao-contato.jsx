import { MdLocalPhone, MdEmail } from "react-icons/md"; // Importando ícones do Material Design
import { IoLocationSharp } from "react-icons/io5";
import "../style/Secao-contato.css"; // Importando o arquivo CSS para estilização
import Botao from "../components/Botao"; // Importando o componente Botão

function Contato() {
    return (
        <div className="container-contato">
            <div className="section-contato">

                <div className="content-contato">
                    <div className="texto-contato">
                        <h1>Entre em <span className="destaque">contato</span></h1>
                        <p>Tem alguma dúvida ou quer um oorçamento?</p>
                        <p>Entre em contato com a gente!</p>
                    </div>

                    <div className="conteudo-contato">
                        <div className="contatos">
                            <div className="icone-contato">
                                <MdLocalPhone size={24} style={{ color: "#007bff" }} />
                            </div>
                            <p className="contato">
                                (11) 9999-9999
                            </p>
                        </div>
                        <div className="contatos">
                            <div className="icone-contato">
                                <MdEmail size={24} style={{ color: "#007bff" }} />
                            </div>
                            <p className="contato">
                                contato@exemplo.com
                            </p>
                        </div>
                        <div className="contatos">
                            <div className="icone-contato">
                                <IoLocationSharp size={24} style={{ color: "#007bff" }}/>
                            </div>
                            <p className="contato">
                                Rua Exemplo, 123 - São Paulo/SP
                            </p>
                        </div>
                    </div>
                </div>   

                <div className="form-contato"> 
                    <form action="../data/contatos.js" method="post">
                        <div className="form-group">
                            <input placeholder="Nome*" type="text" id="nome" name="nome" required />
                            <input placeholder="Email*" type="email" id="Email" name="Email" required />
                        </div>
                        <div className="form-mensagem   ">
                            <textarea className="mensagem" name="mensagem" required placeholder="Sua mensagem*">

                            </textarea>
                        </div>
                        <div className="form-button">
                            <Botao texto="Enviar mensagem" type="submit" />
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default Contato;