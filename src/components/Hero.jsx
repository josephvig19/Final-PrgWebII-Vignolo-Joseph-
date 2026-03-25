import PerfumesDestacados from './PerfumesDestacados';

function Hero() {
    return (
        <>
            <section className="videoFondo">
                <video autoPlay muted loop>
                    <source src="/video/coverr-woman-sprays-perfume-whilst-dancing-5862-1080p.mp4" type="video/mp4" />
                </video>
                <h1 className="titulo" id="titulo">Los mejores perfumes del año</h1>
                <button className="boton">Tenemos lo mejor para ti</button>
            </section>

            <PerfumesDestacados />
        </>
    );
}

export default Hero;