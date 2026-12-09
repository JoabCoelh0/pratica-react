import { RiCodeView } from "react-icons/ri";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { IoIosCloud } from "react-icons/io";
import { MdNavigateNext } from "react-icons/md";


import "./../style/Secao-servicos.css"

function SecaoServicos() {

    return (

        <div className="container-servicos">
            <div className="content-servicos">

                <div title="Serviços" className="titulo-servicos" >
                    <h1>Nossos <span style={{color: '#007bff'}}>Serviços</span></h1>
                    <p>
                        Soluções completas para seu impulsionar o seu negócio. 
                    </p>
                </div>
                <div className="servicos">

                    <div className="servico">
                        <div className="icone-servico"><RiCodeView style={{color: '#007bff'}} size={35}/></div>
                        <div className="descricao-servico">
                            <h3>Desenvolvimento Web</h3>
                            <p>Site e aplicativos web modernos e funcionais.</p>
                        </div>
                        <div className="botao-servico">
                            <MdNavigateNext size={35} style={{color: '#007bff'}}/>
                        </div>
                    </div>


                    <div className="servico" >
                        <div className="icone-servico"> <MdOutlinePhoneAndroid style={{color: '#007bff'}} size={35}/> </div>

                        <div className="descricao-servico">
                            <h3>Aplicativos Mobile</h3>
                            <p>Aplicativos para iOS e Android, desenvolvidos com as melhores práticas.</p>
                        </div>
                        <div className="botao-servico">
                            <MdNavigateNext size={40 } style={{color: '#007bff'}}/>
                        </div>
                    </div>


                    <div className="servico">
                        <div className="icone-servico"> <IoIosCloud style={{color: '#007bff'}}size={40 }/> </div>
                        <div className="descricao-servico">
                            <h3>Consultoria em TI</h3>
                            <p>Estratégias inteligentes para seu serviço.</p>
                        </div>
                        <div className="botao-servico">
                            <MdNavigateNext size={40 } style={{color: '#007bff'}}/>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>

    )

}

export default SecaoServicos;