const MenuSemana = ({
  nombre,
  opciones,
}: {
  nombre: string;
  opciones: readonly (readonly [string, string])[];
}) => (
  <details className="relative">
    <summary className="cursor-pointer list-none rounded border-2 bg-cyan-900 hover:bg-cyan-700 py-2 font-bold text-white">
      {nombre}
    </summary>
    <div className="absolute z-10 mt-1 w-full rounded border bg-white p-2 text-left shadow-lg">
      {opciones.map(([texto, ruta]) => (
        <button
          key={ruta}
          onClick={() => (window.location.hash = ruta)}
          className="block w-full rounded py-2 font-bold "
        >
          {texto}
        </button>
      ))}
    </div>
  </details>
);

function NavBar() {
  const semana1 = [
    ["Home", "#/"] as const,
    ["Flex", "#/flex"] as const,
    ["Grid", "#/grid"] as const,
    ["App", "#/app"] as const,
  ];

  const semana2 = [
    ["Formulario", "#/form"] as const,
    ["Botones", "#/buttons"] as const,
  ];

  return (
    <>
      <h1 className="text-center text-2xl font-bold">Navegación</h1>
      <div className="grid gap-5 p-4 text-center sm:grid-cols-1 md:grid-cols-2">
        <MenuSemana nombre="Semana 1" opciones={semana1} />
        <MenuSemana nombre="Semana 2" opciones={semana2} />
      </div>
    </>
  );
}

export default NavBar;
