import { AlertTriangle, CheckCircle, Loader2 } from "lucide-react";

interface Props {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void
  hasError: boolean;
  setHasError: (value: boolean) => void;
}

export const MultipleStates = ({isLoading, setIsLoading, hasError, setHasError}: Props) => {
  return (
    <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300 font-medium">
          Patrón de Estados Asíncronos (Guards / Early Return):
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => { setIsLoading(!isLoading); setHasError(false); }}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded-md transition-colors cursor-pointer"
          >
            {isLoading ? "Detener Carga" : "Simular Carga"}
          </button>
          <button
            onClick={() => { setHasError(!hasError); setIsLoading(false); }}
            className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs rounded-md transition-colors cursor-pointer"
          >
            {hasError ? "Quitar Error" : "Simular Error"}
          </button>
        </div>
      </div>

      {/* Renderizado condicional escalonado (El orden de evaluación importa) */}
      {isLoading && (
        <div className="p-4 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-3 text-xs text-indigo-300">
          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
          <span>Cargando datos del servidor... Por favor espere.</span>
        </div>
      )}

      {hasError && !isLoading && (
        <div className="p-4 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-xs text-rose-300">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>Error crítico: No se pudo conectar con la base de datos.</span>
        </div>
      )}

      {!isLoading && !hasError && (
        <div className="p-4 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-xs text-emerald-300">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>Datos cargados exitosamente. Sistema operativo y estable.</span>
        </div>
      )}
    </div>
  )
}