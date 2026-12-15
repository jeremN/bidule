import machines from '../art/dock/chantier.webp';

export const vehicles = [
  [0,'la pelleteuse','Elle creuse avec son godet.'],
  [1,'le camion-benne','Il transporte la terre dans sa benne.'],
  [5,'la grue','Elle soulève les charges avec son crochet.'],
  [7,'la bétonnière','Sa cuve tourne pour mélanger le béton.'],
  [9,'le bulldozer','Il pousse la terre avec sa grande lame.'],
  [11,'le rouleau compresseur','Il tasse le sol avec son rouleau.']
] as const;

export function MachineCard({index}:{index:number}) {
  const panel=vehicles[index][0];
  return <span className="machine-hint"><img src={machines} alt="" style={{top:-100*panel+'%'}}/></span>;
}
