import { useState } from "react";
import { GitFork } from "lucide-react";
import { TernaryOperator } from "../../../components/basics/item_6/TernaryOperator";
import { LogicalOperator } from "../../../components/basics/item_6/LogicalOperator";
import { RoleEvaluation } from "../../../components/basics/item_6/RoleEvaluation";
import { MultipleStates } from "../../../components/basics/item_6/MultipleStates";
import { FalsyCoercions } from "../../../components/basics/item_6/FalsyCoercions";

export function ConditionalRendering() {
  // Primera parte:
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  const [role, setRole] = useState<"admin" | "user">("user");

  // Segunda parte:
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [items, setItems] = useState<string[]>(["Proyecto Alfa", "Proyecto Beta"])

  return (
    <div className="space-y-4">
      <div className="space-y-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h3 className="text-base md:text-lg font-semibold text-white flex items-center gap-2">
          <GitFork className="h-5 w-5 text-indigo-400 shrink-0" />
          Laboratorio de Renderizado Condicional
        </h3>

        {/* 1. Operador Ternario (? :) */}
        <TernaryOperator
          isLoggedIn={isLoggedIn}
          setIsLoggedInt={() => setIsLoggedIn(!isLoggedIn)}
        />

        {/* 2. Operador Lógico AND (&&) */}
        <LogicalOperator
          showNotification={showNotification}
          setShowNotification={() => setShowNotification(!showNotification)}
        />

        {/* 3. Evaluación de Roles */}
        <RoleEvaluation
          role={role}
          setRole={setRole}
        />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <h3 className="text-base md:text-lg font-semibold text-white flex items-center gap-2">
          <GitFork className="h-5 w-5 text-indigo-400 shrink-0" />
          Laboratorio Avanzado: Renderizado Condicional
        </h3>

        {/* 1. PATRÓN DE ESTADOS MÚLTIPLES (Carga, Error y Éxito) */}
        <MultipleStates
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          hasError={hasError}
          setHasError={setHasError}
        />

        {/* 2. TRAMPAS COMUNES: EL PELIGRO DEL && CON NÚMEROS (Falsy coercions) */}
        <FalsyCoercions
          items={items}
          setItems={setItems}
        />

      </div>
    </div>
  );
}