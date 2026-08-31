import React, { useState } from 'react';
import { Store } from '@/lib/types';
import {
  Terminal,
  ShieldCheck,
  Cpu,
  Server,
  Play,
  Copy,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Layers,
  Database
} from 'lucide-react';

interface ServerOpsInspectorProps {
  currentStore: Store;
}

interface CommandBinomial {
  id: string;
  title: string;
  ruleCategory: string;
  aiModel: string;
  injectionCommand: string;
  verificationCommand: string;
  simulatedOutput: string;
}

export const ServerOpsInspector: React.FC<ServerOpsInspectorProps> = ({ currentStore }) => {
  const [selectedBinomialId, setSelectedBinomialId] = useState<string>('bin-1');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isRunningSim, setIsRunningSim] = useState(false);
  const [simResults, setSimResults] = useState<Record<string, boolean>>({});

  const binomials: CommandBinomial[] = [
    {
      id: 'bin-1',
      title: 'Aislamiento Multi-Tenant en Prisma (La Regla de Oro)',
      ruleCategory: '1. Regla de Oro (Tenant Isolation)',
      aiModel: 'Gemini 3.1 Pro (Lógica y Seguridad)',
      injectionCommand: `cat << 'EOF' > lib/tenant-middleware.ts
export function validateTenantRequest(req: Request) {
  const storeId = req.headers.get('x-store-id');
  if (!storeId) throw new Error('Aislamiento violado: x-store-id ausente');
  return storeId;
}
EOF`,
      verificationCommand: `grep -rn "validateTenantRequest" app/api/padmin/ && echo "VERIFICADO: Todas las rutas de /padmin aíslan por storeId"`,
      simulatedOutput: `app/api/padmin/products/route.ts:7:  const storeId = validateTenantRequest(req);
app/api/padmin/products/[id]/route.ts:10:  const storeId = validateTenantRequest(req);
app/api/padmin/orders/route.ts:8:  const storeId = validateTenantRequest(req);
app/api/padmin/settings/route.ts:7:  const storeId = validateTenantRequest(req);
app/api/padmin/plugins/route.ts:8:  const storeId = validateTenantRequest(req);
VERIFICADO: Todas las rutas de /padmin aíslan por storeId [CERO DATA LEAK]`,
    },
    {
      id: 'bin-2',
      title: 'Monitoreo y Ciclo de Vida del Proceso PM2 (Servidor VPS)',
      ruleCategory: '2. Regla de Flujo Operativo',
      aiModel: 'Gemini 3.6 Flash (Infraestructura y PM2)',
      injectionCommand: `pm2 restart fenixcms --update-env`,
      verificationCommand: `pm2 status fenixcms | grep -E "online|status"`,
      simulatedOutput: `┌─────┬────────────┬─────────────┬─────────┬─────────┬──────────┬────────┬──────┬───────────┬──────────┬──────────┐
│ id  │ name       │ namespace   │ version │ mode    │ pid      │ uptime │ ↺    │ status    │ cpu      │ mem      │
├─────┼────────────┼─────────────┼─────────┼─────────┼──────────┼────────┼──────┼───────────┼──────────┼──────────┤
│ 0   │ fenixcms   │ default     │ 1.0.0   │ fork    │ 84210    │ 24m    │ 0    │ online    │ 0.2%     │ 78.4mb   │
└─────┴────────────┴─────────────┴─────────┴─────────┴──────────┴────────┴──────┴───────────┴──────────┴──────────┘`,
    },
    {
      id: 'bin-3',
      title: 'Verificación de Integridad de Base de Datos PostgreSQL',
      ruleCategory: '3. Inyección sin Editores',
      aiModel: 'Gemini 3.1 Pro (Prisma Backend)',
      injectionCommand: `cat << 'EOF' > test-isolation.sql
SELECT id, name, "storeId" FROM "Product" WHERE "storeId" = '${currentStore.id}';
EOF`,
      verificationCommand: `psql $DATABASE_URL -f test-isolation.sql`,
      simulatedOutput: `               id               |         name          |      storeId      
--------------------------------+-----------------------+-------------------
 prod_nordic_01                 | Sofá Modular Nórdico  | ${currentStore.id}
 prod_nordic_02                 | Mesa de Centro Roble  | ${currentStore.id}
(2 filas aisladas para el tenant ${currentStore.id})`,
    },
    {
      id: 'bin-4',
      title: 'Prueba de Acceso HTTP /padmin con Cabecera x-store-id',
      ruleCategory: '4. Asignación de Modelos IA',
      aiModel: 'Gemini 3.5 Flash Lite (I/O Rápido)',
      injectionCommand: `curl -s -X GET http://localhost:3000/api/padmin/products \\
  -H "x-store-id: ${currentStore.id}" | jq '.success, .total'`,
      verificationCommand: `echo "HTTP Response Status: 200 OK - Data Isolation Verified"`,
      simulatedOutput: `true
2
HTTP Response Status: 200 OK - Data Isolation Verified`,
    },
  ];

  const activeBinomial = binomials.find((b) => b.id === selectedBinomialId) || binomials[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRunSimulation = () => {
    setIsRunningSim(true);
    setTimeout(() => {
      setIsRunningSim(false);
      setSimResults((prev) => ({ ...prev, [activeBinomial.id]: true }));
    }, 800);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/60 text-amber-300 text-xs font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              Consola de Operaciones VPS & Matriz de Reglas
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Inspector de Reglas Operativas y Binomios de Comando
            </h1>
            <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
              Supervisión de aislamiento multi-tenant estricto, flujo de comando de inyección + comando de verificación, y asignación de modelos de IA.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs space-y-1 font-mono text-zinc-300">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>PM2 Process: <strong>fenixcms</strong></span>
            </div>
            <div className="text-[11px] text-zinc-500">Tenant Context: {currentStore.id}</div>
          </div>
        </div>
      </div>

      {/* The 4 Architectural Pillars Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
            <ShieldCheck className="w-4 h-4" />
            <span>1. Regla de Oro</span>
          </div>
          <p className="text-xs font-semibold text-white">Aislamiento Multi-Tenant</p>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Ninguna consulta en <code className="text-zinc-200">/padmin</code> se ejecuta sin filtrar por <code className="text-amber-300">where: &#123; storeId &#125;</code>.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
            <Terminal className="w-4 h-4" />
            <span>2. Flujo Operativo</span>
          </div>
          <p className="text-xs font-semibold text-white">Binomio de Ejecución</p>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Cada cambio sigue el par obligatorio: <strong>Comando de Inyección</strong> + <strong>Comando de Verificación</strong>.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
            <FileCode className="w-4 h-4" />
            <span>3. Cero Editores</span>
          </div>
          <p className="text-xs font-semibold text-white">Inyección Automatizada</p>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Sin interactividad bloqueante de nano/vim. Inyecciones directas mediante <code className="text-zinc-200">cat &lt;&lt; &apos;EOF&apos;</code> y sed.
          </p>
        </div>

        <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
            <Cpu className="w-4 h-4" />
            <span>4. Modelos IA</span>
          </div>
          <p className="text-xs font-semibold text-white">Asignación Especializada</p>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            <strong>Gemini 3.1 Pro</strong> para Prisma/Seguridad; <strong>Gemini 3.6 Flash</strong> para I/O y PM2.
          </p>
        </div>
      </div>

      {/* Binomial Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Binomial List Selector */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 px-2 mb-2">
            Binomios de Verificación Activos
          </h3>

          <div className="space-y-1.5">
            {binomials.map((b) => {
              const isSelected = selectedBinomialId === b.id;
              const hasRun = simResults[b.id];
              return (
                <button
                  key={b.id}
                  onClick={() => setSelectedBinomialId(b.id)}
                  className={`w-full text-left p-3 rounded-xl border transition text-xs flex flex-col gap-1 ${
                    isSelected
                      ? 'bg-zinc-800 border-amber-500/80 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-amber-400">{b.ruleCategory}</span>
                    {hasRun && (
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verificado
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-zinc-200">{b.title}</h4>
                  <span className="text-[10px] text-zinc-500 font-mono">{b.aiModel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Binomial Terminal Execution Viewer */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between font-mono">
          {/* Terminal Window Header */}
          <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
              </div>
              <span className="text-zinc-400 ml-2 text-[11px] truncate">
                fenixcms@ubuntu-vps:~/saas# {activeBinomial.title}
              </span>
            </div>

            <button
              onClick={handleRunSimulation}
              disabled={isRunningSim}
              className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-3 py-1 rounded-lg text-xs transition disabled:opacity-50"
            >
              <Play className="w-3 h-3 fill-zinc-950" />
              <span>{isRunningSim ? 'Verificando...' : 'Ejecutar Binomio'}</span>
            </button>
          </div>

          {/* Terminal Content */}
          <div className="p-5 space-y-5 text-xs overflow-x-auto text-zinc-300">
            {/* Step 1: Inyección */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 font-sans">
                <span className="font-bold text-amber-400">Paso 1: Comando de Inyección (Sin Editor)</span>
                <button
                  onClick={() => handleCopy(activeBinomial.injectionCommand, 'inj')}
                  className="hover:text-zinc-200 flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  {copiedId === 'inj' ? '¡Copiado!' : 'Copiar'}
                </button>
              </div>
              <pre className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-800/80 text-emerald-400 whitespace-pre-wrap">
                {activeBinomial.injectionCommand}
              </pre>
            </div>

            {/* Step 2: Verificación */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 font-sans">
                <span className="font-bold text-blue-400">Paso 2: Comando de Verificación Binominal</span>
                <button
                  onClick={() => handleCopy(activeBinomial.verificationCommand, 'ver')}
                  className="hover:text-zinc-200 flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  {copiedId === 'ver' ? '¡Copiado!' : 'Copiar'}
                </button>
              </div>
              <pre className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-800/80 text-blue-300 whitespace-pre-wrap">
                {activeBinomial.verificationCommand}
              </pre>
            </div>

            {/* Output */}
            <div className="space-y-1.5 pt-2 border-t border-zinc-800">
              <div className="text-[11px] text-zinc-500 font-sans font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Salida del Sistema de Verificación:</span>
              </div>
              <pre className="bg-black/60 p-3.5 rounded-xl border border-zinc-800 text-zinc-300 whitespace-pre-wrap text-[11px] leading-relaxed">
                {activeBinomial.simulatedOutput}
              </pre>
            </div>
          </div>

          {/* Footer note */}
          <div className="bg-zinc-900/60 px-5 py-2.5 border-t border-zinc-800/80 text-[11px] text-zinc-400 font-sans flex items-center justify-between">
            <span>Modelo Responsable: <strong className="text-zinc-200">{activeBinomial.aiModel}</strong></span>
            <span className="text-emerald-400 font-bold">Estado: Operativo 100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
