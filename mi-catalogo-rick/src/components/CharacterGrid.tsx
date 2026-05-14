import type { Personaje } from '../types';
import CharacterCard from './CharacterCard';

interface Props {
  personajes: Personaje[];
}

function CharacterGrid({ personajes }: Props) {
  return (
    <div className="contenedor-grilla">
      {personajes.map((p) => (
        <CharacterCard key={p.id} p={p} />
      ))}
    </div>
  );
}

export default CharacterGrid;