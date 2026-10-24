import { Bell, Eye, EyeOff } from "lucide-react"

interface Props {
  showNotification: boolean;
  setShowNotification: () => void;
}

export const LogicalOperator = ({showNotification, setShowNotification}: Props) => {
  return (
    <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300 font-medium">
          Operador Lógico && (Notificaciones):
        </span>
        <button
          onClick={setShowNotification}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          {showNotification ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showNotification ? "Ocultar Alerta" : "Mostrar Alerta"}
        </button>
      </div>

      {/* Uso del operador && (Muestra el elemento solo si es true, de lo contrario no renderiza nada) */}
      {showNotification && (
        <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-xs text-indigo-300 flex items-center gap-2">
          <Bell className="h-4 w-4 shrink-0" />
          <span>Esta es una alerta condicional que solo existe en el DOM si la condición es verdadera.</span>
        </div>
      )}
    </div>
  )
}