import { Link } from 'react-router-dom';

function Header({ redesSociales }) {
    return (
        <header id="navegacion" className="navegacion">
            <figure className="logo">
                <img src="/img/logonw.jpg" alt="Perfumes 2024" />
            </figure>
            <div className="alternativas">
                <nav className="catalogo">
                    <ul className="opciones">
                        <li>
                            <Link to="/">Inicio</Link>
                        </li>
                        <li>
                            <Link to="/acerca-de-mi">Acerca de mi</Link>
                        </li>
                        <li>
                            <Link to="/portafolio">Portafolio</Link>
                        </li>
                        <li>
                            <Link to="#">Servicio</Link>
                        </li>
                        <li>
                            <Link to="/contacto">Contacto</Link>
                        </li>
                    </ul>
                </nav>
                <nav className="redes">
                    <ul className="sociales">
                        {redesSociales.map((red, index) => (
                            <li key={index}>
                                <a href={red.url} target="_blank" rel="noopener noreferrer">
                                    <ion-icon name={red.icono}></ion-icon>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;