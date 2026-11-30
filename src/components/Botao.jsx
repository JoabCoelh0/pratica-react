import "../style/Botao.css";
import {
  MdArrowBack,
  MdArrowForward,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md"; // Importando ícones do Material Design


function Botao({ texto, onClick }) {
    return (
        <button className="botao" onClick={onClick}>
            {texto} <MdArrowForward size={20} />
        </button>
    );
}

export default Botao;