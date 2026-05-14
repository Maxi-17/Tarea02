import type { Personaje } from '../types';

function CharacterCard({ p }: { p: Personaje }) {
  return (
    <div className="tarjeta">
      <img src={p.image} alt={p.name} style={{ width: '100%' }} />
      <h3 className="texto-resaltado">{p.name}</h3>
      <p>Especie: {p.species}</p>
      <p>Estado: {p.status}</p>
    </div>
  );
}

export default CharacterCard;