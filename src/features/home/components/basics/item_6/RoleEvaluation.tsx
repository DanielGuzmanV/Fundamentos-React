import { Settings, User } from "lucide-react";

interface Props {
  role: "admin" | "user";
  setRole: (value: "admin" | "user") => void
}

export const RoleEvaluation = ({role, setRole}: Props) => {
  return (
    <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300 font-medium">
          Evaluación por Roles:
        </span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as "admin" | "user")}
          className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
        >
          <option value="user">Usuario Regular</option>
          <option value="admin">Administrador</option>
        </select>
      </div>

      {role === "admin" && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-md text-xs text-rose-300 flex items-center gap-2">
          <Settings className="h-4 w-4 shrink-0" />
          Vista exclusiva de Administrador: Panel de control general habilitado.
        </div>
      )}

      {role === "user" && (
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-md text-xs text-slate-400 flex items-center gap-2">
          <User className="h-4 w-4 shrink-0"/>
          Vista de Usuario Regular: Contenido estándar.
        </div>
      )}
    </div>
  )
}