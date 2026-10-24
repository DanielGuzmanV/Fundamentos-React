import { CheckCircle } from "lucide-react"

interface Props {
  isLoggedIn: boolean;
  setIsLoggedInt: () => void;
}

export const TernaryOperator = ({isLoggedIn, setIsLoggedInt}: Props) => {
  return (
    <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300 font-medium">
          Operador Ternario (Autenticación):
        </span>
        <button
          onClick={setIsLoggedInt}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded-lg transition-colors cursor-pointer"
        >
          {isLoggedIn ? "Cerrar sesión" : "Iniciar sesión"}
        </button>
      </div>

      {/* Uso del ternario para alternar entre dos interfaces distintas */}
      {isLoggedIn ? (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-xs text-emerald-300 flex items-center gap-2">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>Bienvenido de nuevo. (Panel de usuario activo)</span>
        </div>
      ) : (
        <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-md text-xs text-amber-300">
          Por favor, inicia sesión para ver tu contenido exclusivo.
        </div>
      )}
    </div>
  )
}