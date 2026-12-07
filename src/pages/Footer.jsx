import { FaLinkedin, FaGithubSquare, FaYoutube  } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

import "../style/Footer.css"

function Footer() {
  return (
    <footer>
        <div className="footer-content">
            <div className="footer-logo">
                <img src="../../public/Logo Tecnovafuturista em Azul e Ciano.png" alt="Logo" />
            </div>

            <p>© 2026 - Todos os direitos reservados</p>

            <div className="footer-social">
                <a href="https://www.linkedin.com/in/joab-costa/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin size={24} />
                </a>

                <a href="https://www.linkedin.com/in/joab-costa/" target="_blank" rel="noopener noreferrer">
                    <FaGithubSquare size={24} />
                </a>

                <a href="https://www.linkedin.com/in/joab-costa/" target="_blank" rel="noopener noreferrer">
                    <AiFillInstagram size={24} />
                </a>

                <a href="https://www.linkedin.com/in/joab-costa/" target="_blank" rel="noopener noreferrer">
                    <FaYoutube size={24} />
                </a>    
                
            </div>
        </div>
    </footer>
  );
}

export default Footer;