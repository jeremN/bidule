import type {Animal} from './fauna';

const portraits=import.meta.glob<string>('../art/faune/*.webp',{eager:true,import:'default'});
export function AnimalPortrait({id}:{id:Animal['id']}){
  return <img alt="" width="506" height="335" src={portraits['../art/faune/'+id+'.webp']} draggable={false}/>;
}
