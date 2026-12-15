export const wardrobe = ['Le bonnet','L’écharpe','Le parapluie','Les bottes','Le chapeau','Les lunettes de soleil'];
export const forecasts = [
  ['Il neige et il fait froid.', 'Que mettre sur la tête pour avoir chaud ?', 'Comment garder le cou au chaud ?'],
  ['Il pleut.', 'Que déplier au-dessus de la tête ?', 'Avec quoi marcher dans les flaques ?'],
  ['Le soleil brille très fort.', 'Que mettre pour faire de l’ombre sur le visage ?', 'Comment protéger les yeux ?']
];
export const dishes = ['L’assiette','Le verre','La cuillère'];
export const washing = ['Je mouille mes mains.','Je prends du savon.','Je frotte partout, même entre les doigts.','Je rince la mousse.','Je sèche mes mains.'];

export function outfits(weather:number,second:boolean){
  return forecasts.map((_,i)=>((weather+i)%3)*2+Number(second));
}

// Each place has a plate, a glass and a spoon. In discovery mode only one is missing.
export function missing(hard:boolean,offset:number){
  return Array.from({length:hard?2:3},(_,guest)=>hard?[0,1,2]:[(offset+guest)%3]);
}

export function remaining(step:number,hard:boolean){
  return washing.map((_,i)=>i).slice(step,hard?undefined:step+2);
}
