import { Link } from "react-router-dom";

function Personajes({ personajes }) {
	return (
		<section className="personajes-grid" aria-label="Listado de personajes">
			{personajes.map((personaje) => (
				<article
					className="card personaje-card"
					key={personaje.id}
				>
					<Link
						to={`/personaje/${personaje.id}`}
						className="card-enlace"
					>
						<img
							src={personaje.image}
							alt={personaje.name}
						/>
						<div className="card-contenido">
							<h2>{personaje.name}</h2>
							<p>
								<strong>Estado:</strong> {personaje.status}
							</p>
							<p>
								<strong>Especie:</strong> {personaje.species}
							</p>
						</div>
					</Link>
				</article>
			))}
		</section>
	);
}

export default Personajes;
