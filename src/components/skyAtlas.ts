export const sky=[
  {id:'sun',name:'Le Soleil',kind:'Étoile',color:'#ffad14',
    fact:'Le Soleil fabrique sa lumière. Il éclaire et réchauffe la Terre.',
    more:'Le Soleil est l’étoile la plus proche de nous. Sa lumière met environ huit minutes à arriver sur Terre. Ne regarde jamais directement le Soleil.',
    question:'Qui est une étoile et produit sa propre lumière ?'},
  {id:'mercury',name:'Mercure',kind:'Planète',color:'#b19989',
    fact:'Mercure est la plus petite des huit planètes et la plus proche du Soleil.',
    more:'Sa surface rocheuse est creusée de cratères. Elle fait un tour du Soleil en 88 jours terrestres.',
    question:'Quelle est la première planète en partant du Soleil ?'},
  {id:'venus',name:'Vénus',kind:'Planète',color:'#eda54d',
    fact:'Une épaisse couche de nuages cache le sol de Vénus.',
    more:'Son atmosphère retient beaucoup de chaleur. Vénus est la planète la plus chaude du Système solaire. Elle peut briller dans le ciel du matin ou du soir en renvoyant la lumière du Soleil.',
    question:'Quelle planète très chaude est cachée sous d’épais nuages ?'},
  {id:'earth',name:'La Terre',kind:'Planète',color:'#2586df',
    fact:'C’est notre planète ! Les océans couvrent la plus grande partie de sa surface.',
    more:'La Terre tourne sur elle-même en environ un jour. Du côté éclairé par le Soleil, c’est le jour. Du côté opposé, c’est la nuit.',
    question:'Sur quelle planète habitons-nous ?'},
  {id:'mars',name:'Mars',kind:'Planète',color:'#e7673c',
    fact:'Le sol de Mars contient de la poussière rouge. Des robots roulent sur ses cailloux.',
    more:'Des oxydes de fer, comme ceux de la rouille, colorent le sol. Les robots qui explorent la surface sont aussi appelés rovers.',
    question:'Sur quelle planète rouge des robots roulent-ils ?'},
  {id:'jupiter',name:'Jupiter',kind:'Planète',color:'#f9cd94',
    fact:'Jupiter est la plus grande des huit planètes. Tu vois ses bandes de nuages ?',
    more:'Cette géante est surtout composée d’hydrogène et d’hélium. Sa Grande Tache rouge est une immense tempête.',
    question:'Quelle est la plus grande planète, avec une grande tache rouge ?'},
  {id:'saturn',name:'Saturne',kind:'Planète',color:'#f8d184',
    fact:'De grands anneaux entourent Saturne. Ils sont faits surtout de morceaux de glace.',
    more:'Les morceaux de glace tournent autour de Saturne. Jupiter, Uranus et Neptune ont aussi des anneaux, beaucoup moins visibles.',
    question:'Qui porte les grands anneaux de glace que tu vois sur le dessin ?'},
  {id:'uranus',name:'Uranus',kind:'Planète',color:'#87e3e3',
    fact:'Uranus est une planète bleu clair qui tourne presque couchée sur le côté.',
    more:'Son axe de rotation est très incliné. Près de ses pôles, le jour puis la nuit peuvent chacun durer plus de quarante années terrestres.',
    question:'Quelle planète bleu clair tourne presque couchée sur le côté ?'},
  {id:'neptune',name:'Neptune',kind:'Planète',color:'#336ddd',
    fact:'Neptune est la plus éloignée du Soleil parmi les huit planètes.',
    more:'Des vents très rapides soufflent dans son atmosphère. Un tour du Soleil y dure environ 165 années terrestres.',
    question:'Quelle est la huitième planète en partant du Soleil ?'},
  {id:'moon',name:'La Lune',kind:'Satellite naturel',color:'#c3c4d2',
    fact:'La Lune tourne autour de la Terre. Elle renvoie la lumière du Soleil.',
    more:'Nous voyons une partie plus ou moins grande de son côté éclairé. C’est ce qui donne les phases de la Lune, du fin croissant à la pleine lune.',
    question:'Quel satellite naturel de la Terre peut ressembler à un croissant ?'},
  {id:'satellite',name:'Le satellite',kind:'Satellite artificiel',color:'#5297f0',
    fact:'Des humains ont construit ce satellite. Une fusée l’a emporté dans l’espace.',
    more:'Il tourne autour de la Terre. Certains satellites photographient les nuages pour prévoir le temps. Leurs panneaux solaires transforment la lumière en électricité.',
    question:'Qui a été fabriqué par des humains et emporté par une fusée ?'}
] as const;
export type SkyItem=typeof sky[number];
export type SkyId=SkyItem['id'];
export const planets=sky.filter(item=>item.kind==='Planète');
export function orbitOf(item:SkyItem){
  const center=item.kind==='Planète'||item.id==='sun'?sky[0]:sky[3];
  const traveller=item.id==='sun'?sky[3]:item;
  return {center,traveller,caption:traveller.name+' tourne autour '+(center.id==='sun'?'du Soleil.':'de la Terre.')};
}
export function skyText(item:SkyItem){
  return item.name+'. '+item.kind+'. '+item.fact;
}
export function orbitPoint(angle:number){
  return {x:160+106*Math.cos(angle),y:136+106*Math.sin(angle)};
}
export function angleAt(x:number,y:number){
  return Math.hypot(x-160,y-136)<32?null:Math.atan2(y-136,x-160);
}
export const spaceVisits=[
  {to:'/espace',station:'fusee',label:'Lancer la fusée'},
  {to:'/orbite',station:'satellite',label:'Déplier le satellite'},
  {to:'/orbite',station:'telescope',label:'Observer les étoiles'},
  {to:'/lune-mars',station:'habitat',label:'Explorer la Lune'},
  {to:'/lune-mars',station:'rover',label:'Rouler sur Mars'}
] as const;
export function skyChoices(index:number){
  const set=[sky[index],sky[(index+3)%sky.length],sky[(index+6)%sky.length]];
  const start=(index+1)%3;
  return [...set.slice(start),...set.slice(0,start)];
}
