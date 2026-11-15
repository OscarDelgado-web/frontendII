export const Form = () => {
  return (
    <div className="flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-center">
        Registro de Productos
      </h2>
      <div className="flex flex-col gap-4 my-4 bg-gray-200 p-5 rounded mx-auto w-1/2">
        <input
          type="text"
          className="p-2 border rounded bg-white w-full"
          name="nombre_producto"
          id="name"
          placeholder="Nombre del producto"
        />
        <input
          type="number"
          className="p-2 border rounded  bg-white w-full"
          name="precio_producto"
          id="price"
          placeholder="Precio del producto"
        />
        <button className="bg-sky-700 px-4 py-2 rounded text-white hover:bg-sky-900 cursor-pointer">
          Enviar
        </button>
      </div>
    </div>
  );
};
