import React from "react";

export interface BotonProps {
  children: React.ReactNode;
  onClick?: () => void;
  tipo?: "button" | "submit" | "reset";
  variante?: "primario" | "peligro" | "secundario" | "exito";
  className?: string;
  disabled?: boolean;
  darkMode?: boolean;
  dark?: boolean;
}

function Boton({
  children,
  onClick,
  tipo = "button",
  variante = "primario",
  className = "",
  disabled,
  darkMode = false,
  dark = false,
}: BotonProps) {
  // Clases comunes para todos los botones (sin color de fondo fijo)
  const estilosBase =
    "px-4 py-2 rounded-lg font-semibold text-white transition-colors duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:cursor-notallowed dark:shadow-none";

  // Colores según la variante elegida con soporte para modo normal y modo dark (dark:)
  const estilosVariante = {
    primario: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600",
    peligro: "bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600",
    secundario: "bg-slate-600 hover:bg-slate-700 dark:bg-slate-500 dark:hover:bg-slate-600",
    exito: "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600",
  };

  const isDark = darkMode || dark;

  // Si se pasa darkMode o dark como prop directamente al componente
  const estiloColor = isDark
    ? "dark bg-gray-800 hover:bg-gray-900 border border-gray-600 text-white dark:bg-gray-800 dark:hover:bg-gray-900 dark:border-gray-500"
    : estilosVariante[variante];

  return (
    <button
      type={tipo}
      onClick={onClick}
      disabled={disabled}
      className={`${estilosBase} ${estiloColor} ${className}`.trim()}
    >
      {children}
    </button>
  );
}

export default Boton;
