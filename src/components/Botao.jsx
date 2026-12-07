import "../style/Botao.css";
import { MdArrowForward } from "react-icons/md"; // Importando ícones do Material Design


function Botao({ texto, onClick, type }) {
    return (
        <button className="botao" onClick={onClick} type={type}>
            {texto} <MdArrowForward size={20} />
        </button>
    );
}

export default Botao;