export const cast=['Pipo le piaf','Moka le lapin','Romy la renarde'];
const names=['Pipo','Moka','Romy'];
const places=['dans la forêt','au bord de la mer','dans la montagne'];
const worlds=['/foret','/mer','/montagne'] as const;
const scenes=[
  ['Des branches craquent sous les pas de','Un grand chêne se balance.'],
  ['Une vague chatouille les pieds de','Les mouettes tournent dans le ciel.'],
  ['Un flocon se pose sur le nez de','La neige étouffe tous les bruits.']
];
const discoveries=[
  ['Cric, crac !','Un gros œuf tacheté remue.','La coquille se fend.','Un petit dragon en sort !','Le dragon'],
  ['Bip, bip !','Un paquet saute tout seul.','Le couvercle se soulève.','Un petit robot fait coucou !','Le robot'],
  ['Toc, toc !','Un coquillage frappe le sol.','Deux pinces soulèvent la coquille.','Un petit crabe montre sa tête !','Le crabe']
];
const endings=[
  ['tape trois fois du pied.','danse aussi, jusqu’au dernier pas !'],
  ['souffle des bulles.','en fait éclater une. Ploc !'],
  ['bâille et ferme les yeux.','se blottit tout près. Bonne nuit !']
];
export const choices=[cast,['La forêt','La plage','La montagne'],['Un œuf','Un paquet','Un coquillage'],['Danser','Des bulles','Dormir']];
export const questions=['Qui part en balade ?','Où commence l’histoire ?','Quelle surprise se cache là ?','Comment finit l’histoire ?'];

export function isTale(id:unknown):id is string{
  return typeof id==='string' && /^t[0-2]{4}$/.test(id);
}
export function archive(raw:string|null){
  return [...new Set((raw||'').split(',').filter(isTale))];
}
export function compose(id:string){
  if(!isTale(id))throw new Error('Choix inconnus');
  const [hero,place,object,end]=Array.from(id.slice(1),Number);
  const name=names[hero], found=discoveries[object], ending=endings[end];
  return {id,hero,place,object,end,kind:'invention',world:worlds[place],
    title:name+' '+places[place],
    pages:[
      [scenes[place][0]+' '+name+'.',scenes[place][1]],
      [found[0],found[1]],
      [found[2],found[3]],
      [found[4]+' '+ending[0],name+' '+ending[1]]
    ]
  } as const;
}
export type Tale=ReturnType<typeof compose>;
