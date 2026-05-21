function Carga({ mensaje = "Cargando personajes..." }) {
  return (
    <section className="estado estado-carga" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{mensaje}</p>
    </section>
  );
}

export default Carga;
