import { useState, useEffect } from 'react';
import type { Personaje } from './types';
import CharacterCard from './components/CharacterCard';

function App() {
    
  const [lista, setLista] = useState<Personaje[]>([]);

  useEffect(() => {    
    fetch('https://rickandmortyapi.com/api/character')
      .then(respuesta => respuesta.json())
      .then(datos => setLista(datos.results))
      .catch(error => console.log("Error:", error));
  }, []); 

  return (
    <div>
      <header>
        <h1>Rick and Morty API</h1>
        <p>Tarea Obligatoria 02 - React + TS</p>
      </header>

      <main className="contenedor-grilla">
        {lista.map((p) => (
          <CharacterCard key={p.id} p={p} />
        ))}
      </main>

      <footer>
        <p>© 2026 - Actividad Obligatoria 2 - Maxi17</p>
      </footer>
    </div>
  );
}

export default App;