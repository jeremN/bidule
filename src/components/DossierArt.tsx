import type {FilePair} from './cm2French';
const strips=import.meta.glob<string>('../art/dock/{fete,foret,musique,rail,port,recyclage}.webp',{eager:true,import:'default'});
const panels={fete:[0,8],foret:[1,7],musique:[0,3],rail:[0,7],port:[3,8],recyclage:[2,8]};
export function DossierArt({id}:{id:FilePair['art']}){
  const [index,count]=panels[id];
  return <svg viewBox="0 0 192 128" aria-hidden="true" overflow="hidden">
    <image href={strips['../art/dock/'+id+'.webp']} width="192" height={128*count} y={-128*index}/>
  </svg>;
}
