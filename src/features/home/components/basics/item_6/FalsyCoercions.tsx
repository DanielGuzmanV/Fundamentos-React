import { CheckCircle, XCircle } from "lucide-react"

interface Props {
  items: string[];
  setItems: (value: string[]) => void
}

export const FalsyCoercions = ({items, setItems}: Props) => {
  return (
    <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300 font-medium">
          Casos de Borde y Prácticas Incorrectas:
        </span>
        <button
          onClick={() => setItems(items.length > 0 ? [] : ["Proyecto Alfa", "Proyecto Beta"])}
          className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded-md transition-colors cursor-pointer"
        >
          {items.length > 0 ? "Vaciar Lista (0 items)" : "Rellenar Lista"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* FORMA INCORRECTA */}
        <div className="p-3 rounded-md bg-rose-500/5 border border-rose-500/20 space-y-1.5">
          <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
            <XCircle className="h-3.5 w-3.5" />
            <span>LO QUE NO SE DEBE HACER:</span>
          </div>
          <p className="text-slate-400 text-[11px]">
            Usar <code className="text-rose-300">items.length && ...</code>. Si el array está vacío, su longitud es <code>0</code> (un valor falsy en JS), por lo que React imprimirá el número <code>0</code> en pantalla en lugar de ignorarlo.
          </p>
          <div className="p-2 bg-slate-900 rounded font-mono text-slate-300">
            {items.length && <p>Elementos totales: {items.length}</p>} 
            {/* Si items.length es 0, renderiza un '0' feo en la UI */}
          </div>
        </div>

        {/* FORMA CORRECTA */}
        <div className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <CheckCircle className="h-3.5 w-3.5" />
            <span>BUENA PRÁCTICA:</span>
          </div>
          <p className="text-slate-400 text-[11px]">
            Evaluar explícitamente un booleano estricto o usar operadores relacionales (<code className="text-emerald-300">items.length &gt; 0</code>).
          </p>
          <div className="p-2 bg-slate-900 rounded font-mono text-slate-300">
            {items.length > 0 && <p>Elementos totales: {items.length}</p>}
            {items.length === 0 && <p className="text-slate-500">No hay elementos.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}