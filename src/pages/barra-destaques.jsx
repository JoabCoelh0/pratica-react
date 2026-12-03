import "../../src/style/barra-destaques.css";
import { MdBolt, MdVerifiedUser, MdHeadsetMic, MdBarChart } from "react-icons/md";

function BarraDestaques() {
    return(
        <div className="barra-destaques">
            <div className="barra-destaques-container">
                
                <div className="barra-destaques-item">
                    <MdBolt size={45} style={{ color:'#007BFF' }}/>
                    <div className="barra-destaques-item-text">
                        <p> Alta Performace </p>
                        <span> Site mais rápido </span>
                    </div>
                    
                </div>

                <div className="barra-destaques-item">
                    <MdVerifiedUser size={45} style={{ color:'#007BFF' }}/>    
                    <div className="barra-destaques-item-text">
                        <p> Segurança Garantida </p>
                        <span> Seus dados protegidos </span>
                    </div>
                </div>

                <div className="barra-destaques-item">
                    <MdHeadsetMic size={45} style={{ color:'#007BFF' }}/>
                    <div className="barra-destaques-item-text">
                        <p> Suporte Especializado </p>
                        <span> Sempre ao seu lado </span>
                    </div>
                </div>

                <div className="barra-destaques-item-destaque">
                    <MdBarChart size={45} style={{ color:'#007BFF' }} />
                    <div className="barra-destaques-item-text">
                       <p> Resultados Reais </p>
                        <span> Seu négocio em crescimento </span> 
                    </div>
                    
                </div>
            
            </div>
        </div>

    )
}


export default BarraDestaques;