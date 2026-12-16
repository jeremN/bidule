import type {Story} from './cm1French';
const pictures=import.meta.glob<string>('../art/{ecole,marche,mare,potager,veterinaire,hopital}.webp',{eager:true,import:'default'});
export function ReadingArt({id}:{id:Story['art']}){
  return <img alt="" src={pictures['../art/'+id+'.webp']} width="506" height="335" draggable={false}/>;
}
