/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Layers, 
  Server, 
  Database, 
  Zap, 
  Copy, 
  Check, 
  ShieldAlert, 
  Cpu, 
  Globe2 
} from 'lucide-react';

interface Option {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  isCorrect: boolean;
  explanation: string;
}

const OPTIONS: Option[] = [
  {
    id: 'a',
    text: 'Sustituye la necesidad de gestionar copias de seguridad en bases de datos relacionales',
    isCorrect: false,
    explanation: 'Falso. Docker no reemplaza las copias de seguridad. Si se eliminan o corrompen los volúmenes persistentes sin respaldos (mysqldump, snapshots), los datos se perderían.',
  },
  {
    id: 'b',
    text: 'Optimiza de forma automática el consumo físico de memoria RAM del sistema operativo host',
    isCorrect: false,
    explanation: 'Falso. La contenedorización impone una ligera sobrecarga (overhead de virtualización de SO / Docker Desktop) y no optimiza mágicamente la memoria física del host.',
  },
  {
    id: 'c',
    text: 'Garantiza paridad absoluta de entornos y reproducibilidad exacta entre local y producción',
    isCorrect: true,
    explanation: '¡Correcto! Docker Compose orquesta múltiples servicios (PHP/WordPress, MySQL, Redis) con versiones fijas, extensiones, dependencias y redes aisladas, eliminando el problema de "en mi máquina funciona" (Dev/Prod Parity, Factor X de The Twelve-Factor App).',
  },
  {
    id: 'd',
    text: 'Elimina por completo la necesidad de utilizar servidores web perimetrales como Nginx',
    isCorrect: false,
    explanation: 'Falso. En arquitecturas profesionales con Docker Compose es muy común utilizar Nginx como reverse proxy o servidor web perimetral frente a php-fpm o el contenedor de WordPress.',
  },
];

const SAMPLE_COMPOSE = `version: '3.8'

services:
  wordpress:
    image: wordpress:6.4-php8.2-apache
    restart: always
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db:3306
      WORDPRESS_DB_USER: wp_user
      WORDPRESS_DB_PASSWORD: secure_password
      WORDPRESS_DB_NAME: wp_database
    volumes:
      - wp_data:/var/www/html
    depends_on:
      - db
      - redis

  db:
    image: mysql:8.0
    restart: always
    environment:
      MYSQL_DATABASE: wp_database
      MYSQL_USER: wp_user
      MYSQL_PASSWORD: secure_password
      MYSQL_RANDOM_ROOT_PASSWORD: '1'
    volumes:
      - db_data:/var/lib/mysql

  redis:
    image: redis:7-alpine
    restart: always
    ports:
      - "6379:6379"

volumes:
  wp_data:
  db_data:`;

export default function App() {
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | 'd' | null>('c');
  const [showCompose, setShowCompose] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SAMPLE_COMPOSE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selected = OPTIONS.find(o => o.id === selectedOption);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Encabezado */}
        <header className="border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Arquitectura de Software & DevOps
            </span>
            <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              WordPress Stack
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            ¿Por qué es Docker Compose el estándar actual para aislar el entorno de desarrollo local de WordPress (PHP + MySQL + Redis)?
          </h1>
          <p className="mt-2 text-slate-400 text-sm sm:text-base">
            Evaluación técnica de aislamiento de contenedores, reproducibilidad de entornos y orquestación multicapa.
          </p>
        </header>

        {/* Sección de Opciones */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
            Seleccione una opción:
          </h2>

          <div className="space-y-3">
            {OPTIONS.map((opt) => {
              const isSelected = selectedOption === opt.id;
              let borderStyle = 'border-slate-800 bg-slate-800/60 hover:bg-slate-800 hover:border-slate-700';
              
              if (isSelected) {
                borderStyle = opt.isCorrect
                  ? 'border-emerald-500 bg-emerald-950/40 ring-1 ring-emerald-500'
                  : 'border-rose-500 bg-rose-950/40 ring-1 ring-rose-500';
              }

              return (
                <button
                  key={opt.id}
                  id={`option-btn-${opt.id}`}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-4 ${borderStyle}`}
                >
                  <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-bold text-sm uppercase ${
                    isSelected 
                      ? (opt.isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white')
                      : 'bg-slate-700 text-slate-200'
                  }`}>
                    {opt.id}
                  </div>

                  <div className="flex-1">
                    <p className={`text-base font-medium ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {opt.text}
                    </p>
                  </div>

                  {isSelected && (
                    <div className="shrink-0">
                      {opt.isCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : (
                        <XCircle className="w-6 h-6 text-rose-400" />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Retroalimentación de la Opción Seleccionada */}
        {selected && (
          <section className={`p-6 rounded-2xl border ${
            selected.isCorrect
              ? 'border-emerald-500/40 bg-emerald-950/30'
              : 'border-rose-500/40 bg-rose-950/30'
          }`}>
            <div className="flex items-center gap-3 mb-2">
              {selected.isCorrect ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  <h3 className="text-lg font-semibold text-emerald-300">
                    Respuesta Correcta: Opción {selected.id.toUpperCase()}
                  </h3>
                </>
              ) : (
                <>
                  <XCircle className="w-6 h-6 text-rose-400" />
                  <h3 className="text-lg font-semibold text-rose-300">
                    Opción Incorrecta ({selected.id.toUpperCase()})
                  </h3>
                </>
              )}
            </div>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              {selected.explanation}
            </p>
          </section>
        )}

        {/* Desglose Técnico Completo de los 3 Servicios */}
        <section className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-700/60 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-sky-400" />
                Arquitectura WordPress desacoplada con Docker Compose
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                ¿Por qué es fundamental la paridad exacta en cada capa del stack?
              </p>
            </div>
            <button
              id="toggle-compose-btn"
              onClick={() => setShowCompose(!showCompose)}
              className="px-3.5 py-1.5 text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors border border-slate-600"
            >
              {showCompose ? 'Ocultar docker-compose.yml' : 'Ver docker-compose.yml'}
            </button>
          </div>

          {/* Tarjetas de Servicios */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2.5 text-sky-400 font-semibold mb-2">
                <Server className="w-5 h-5" />
                <span>WordPress / PHP</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fija la versión exacta de PHP (ej. 8.2), módulos (gd, mysqli, opcache) y dependencias sin alterar el sistema operativo anfitrión.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2.5 text-amber-400 font-semibold mb-2">
                <Database className="w-5 h-5" />
                <span>MySQL / MariaDB</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mantiene persistencia con volúmenes dedicados e iguala los flags de configuración y cotejamiento de caracteres con el servidor de producción.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2.5 text-rose-400 font-semibold mb-2">
                <Zap className="w-5 h-5" />
                <span>Redis (Cache)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Permite depurar caché de objetos persistente (Redis Object Cache) en local exactamente igual a cómo operará en producción.
              </p>
            </div>
          </div>

          {/* Docker compose snippet toggle */}
          {showCompose && (
            <div className="mt-4 rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                <span className="text-xs font-mono text-slate-300">docker-compose.yml</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto">
                <code>{SAMPLE_COMPOSE}</code>
              </pre>
            </div>
          )}
        </section>

        {/* Resumen de Justificación de Descarte */}
        <section className="bg-slate-800/30 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
            Resumen de descarte de las demás opciones:
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
              <span><strong>Opción A:</strong> Docker no sustituye la estrategia de backups; los datos en volúmenes deben ser respaldados periódicamente.</span>
            </li>
            <li className="flex items-start gap-2">
              <Cpu className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
              <span><strong>Opción B:</strong> Los contenedores no reducen mágicamente el consumo de RAM del host; de hecho, Docker Desktop añade una ligera sobrecarga.</span>
            </li>
            <li className="flex items-start gap-2">
              <Globe2 className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
              <span><strong>Opción D:</strong> Nginx u otros proxies inversos siguen siendo esenciales tanto en desarrollo como en producción para SSL, balanceo y compresión.</span>
            </li>
          </ul>
        </section>

      </div>
    </div>
  );
}

