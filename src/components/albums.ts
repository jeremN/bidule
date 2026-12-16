import type { worlds } from './WorldArt';

export type Album={
  id:string; title:string; kind:'lecture'|'documentaire';
  world:typeof worlds[number]['to'];
  pages:readonly (readonly [string,string])[];
};
export const albums:Album[]=[
  {id:'mimi',title:'Mimi le chat',kind:'lecture',world:'/maison',pages:[
    ['Mimi dort.','Il rêve.'],
    ['La balle roule.','Mimi se lève.'],
    ['Il saute.','Il rate la balle !'],
    ['La balle dort.','Mimi aussi.']
  ]},
  {id:'lulu',title:'Lulu et la lune',kind:'lecture',world:'/foret',pages:[
    ['Lulu sort.','La nuit tombe.'],
    ['Il a vu la lune.','Elle est là !'],
    ['Il monte.','La lune est loin.'],
    ['Lulu bâille.','Salut, la lune !']
  ]},
  {id:'voile',title:'La voile de Lila',kind:'lecture',world:'/port',pages:[
    ['Lila rame.','La mer est calme.'],
    ['Le vent se lève.','Lila rit.'],
    ['La voile se gonfle.','Le bateau file !'],
    ['Lila arrive.','Voilà le port !']
  ]},
  {id:'haricot',title:'Sous la terre',kind:'documentaire',world:'/potager',pages:[
    ['Un haricot est une graine.','Dans la terre humide, il absorbe de l’eau et gonfle.'],
    ['Une petite racine sort de la graine.','Elle pousse vers le bas et absorbe de l’eau.'],
    ['La tige se redresse.','Elle soulève les deux moitiés de la graine, qui contiennent des réserves.'],
    ['Les feuilles se déplient.','Grâce à la lumière, la plante fabrique sa nourriture avec de l’eau et un gaz de l’air.']
  ]},
  {id:'pluie',title:'D’où vient la pluie ?',kind:'documentaire',world:'/meteo',pages:[
    ['Le soleil chauffe la mer.','Une partie de l’eau devient de la vapeur invisible.'],
    ['En montant, l’air se refroidit.','De la vapeur se transforme en minuscules gouttes qui forment un nuage.'],
    ['Des gouttes se rejoignent et grossissent.','Quand elles sont assez lourdes, elles tombent en pluie.'],
    ['Une partie de la pluie rejoint les rivières.','Elles ramènent de l’eau à la mer et le voyage continue.']
  ]},
  {id:'decollage',title:'Cap sur les étoiles',kind:'documentaire',world:'/espace',pages:[
    ['Un satellite attend dans le nez de la fusée.','Cette coque le protège pendant le départ.'],
    ['Les moteurs éjectent des gaz vers le bas.','Cela pousse la fusée vers le haut.'],
    ['Très haut, il reste peu d’air.','La coque s’ouvre et se détache.'],
    ['Le satellite se sépare de la fusée et déplie ses panneaux solaires.','Ils transforment la lumière du Soleil en électricité.']
  ]}
];

export function wordParts(sentence:string){
  return sentence.split(/([\p{L}’]+)/u).map(text=>({text,word:/\p{L}/u.test(text)}));
}
