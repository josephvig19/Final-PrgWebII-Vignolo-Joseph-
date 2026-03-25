function PerfumesDestacados() {
    const perfumes = [
        {
            nombre: "Dior Sauvage",
            marca: "Dior",
            imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
            precio: "$120"
        },
        {
            nombre: "Bleu de Chanel",
            marca: "Chanel",
            imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400",
            precio: "$150"
        },
        {
            nombre: "One Million",
            marca: "Paco Rabanne",
            imagen: "https://images.unsplash.com/photo-1588405748880-12d1d2a59ff9?w=400",
            precio: "$95"
        },
        {
            nombre: "Acqua di Gio",
            marca: "Giorgio Armani",
            imagen: "https://images.unsplash.com/photo-1595425959632-34f4406d82e2?w=400",
            precio: "$110"
        },
        {
            nombre: "La Vie Est Belle",
            marca: "Lancôme",
            imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400",
            precio: "$130"
        },
        {
            nombre: "Good Girl",
            marca: "Carolina Herrera",
            imagen: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400",
            precio: "$125"
        },
        {
            nombre: "Black Opium",
            marca: "Yves Saint Laurent",
            imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400",
            precio: "$135"
        },
        {
            nombre: "Eros",
            marca: "Versace",
            imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
            precio: "$105"
        }
    ];

    return (
        <section className="perfumes-destacados">
            <h2 className="subtitulo">Perfumes de Diseñador</h2>
            <p className="descripcion-perfumes">Descubre nuestra colección exclusiva de fragancias premium</p>

            <div className="grid-perfumes">
                {perfumes.map((perfume, index) => (
                    <div key={index} className="card-perfume">
                        <div className="imagen-perfume">
                            <img src={perfume.imagen} alt={perfume.nombre} />
                        </div>
                        <div className="info-perfume">
                            <h3>{perfume.nombre}</h3>
                            <p className="marca">{perfume.marca}</p>
                            <p className="precio">{perfume.precio}</p>
                            <button className="btn-comprar">Ver Detalles</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default PerfumesDestacados;