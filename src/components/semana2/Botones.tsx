import { useState } from "react";
import Boton from "./Boton";

function Botones() {
  const [modoOscuro, setModoOscuro] = useState(false);

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-300 ${
        modoOscuro ? "dark bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="flex gap-6 flex-col items-center justify-center">
        <div className="flex flex-col gap-2 justify-center bg-white dark:bg-gray-800 p-10 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 transition-colors w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-2">
            Botones con el componente Boton.tsx
          </h1>
          <div className="flex flex-col gap-4">
            <Boton
              tipo="button"
              onClick={() => alert("Boton primario clickeado")}
              variante="primario"
            >
              Boton Primario y tipo button
            </Boton>
            <Boton
              tipo="submit"
              onClick={() => alert("Estas seguro de esta accion?")}
              variante="peligro"
            >
              Boton Peligro y tipo submit
            </Boton>
            <Boton
              tipo="reset"
              onClick={() => alert("Boton secundario clickeado")}
              variante="secundario"
            >
              Boton Secundario y tipo reset
            </Boton>
            <Boton
              tipo="submit"
              onClick={() => alert("Boton exito clickeado")}
              variante="exito"
            >
              Boton Exito
            </Boton>
            <Boton
              tipo="submit"
              onClick={() => alert("Boton disabled clickeado")}
              disabled
            >
              Boton Disabled
            </Boton>
             <button
          onClick={() => setModoOscuro(!modoOscuro)}
          className="px-4 py-2 rounded-lg font-medium border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors shadow-sm"
        >
          {modoOscuro ? "Modo Claro" : "Modo Oscuro"}
        </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Botones;
