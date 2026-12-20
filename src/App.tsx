import { useState } from 'react';

const modules = [
  { name: 'BUILD AI', description: 'Criação de sites, aplicações e lojas.', icon: '⌘' },
  { name: 'SALES AI', description: 'Prospecção, clientes e vendas.', icon: '◈' },
  { name: 'PROMPT AI', description: 'Criação e otimização de prompts.', icon: '✳' },
  { name: 'CONNECT AI', description: 'APIs, integrações e automações.', icon: '⌘' },
  { name: 'GENERATIVE AI', description: 'Imagens, vídeos, áudio e voz.', icon: '✦' },
  { name: 'VOICE AI', description: 'Comunicação e chamadas telefónicas.', icon: '◉' }
];

export default function App() {
  const [active, setActive] = useState('MEGA BRAIN CORE');

  return (
    <main className="app">
      <aside className="sidebar">
        <h2>MEGA BRAIN</h2>
        <p>DREAM ECOSYSTEM</p>
        <nav>
          <button onClick={() => setActive('MEGA BRAIN CORE')}>
            ◈ Mega Brain Core
          </button>
          {modules.map(module => (
            <button key={module.name} onClick={() => setActive(module.name)}>
              {module.icon} {module.name}
            </button>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        <header>
          <span> DREAM ECOSYSTEM / WORKSPACE</span>
          <span>CORE SYSTEM</span>
        </header>

        <div className="content">
          <small>INTELLIGENCE ECOSYSTEM</small>
          <h1>{active}</h1>
          <p>
            Um ecossistema de inteligência artificial,
            criação e automação coordenado pelo Mega Brain Core.
          </p>

          <div className="modules">
            {modules.map(module => (
              <article key={module.name}>
                <span>{module.icon}</span>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <button onClick={() => setActive(module.name)}>
                  Abrir módulo →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}