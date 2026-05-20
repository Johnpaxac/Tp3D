function MensajeError({ mensaje }) {
  return (
    <section className="estado estado-error" role="alert">
      <p>{mensaje}</p>
    </section>
  );
}

export default MensajeError;
