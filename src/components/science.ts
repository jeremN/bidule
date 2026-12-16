// Deux essais par phénomène. Le second ne fait varier qu'un paramètre.
export const investigations = {
  wind: {
    title:'Le moulin à vent', question:'Quand le vent arrive, que font les ailes ?', compare:'Si le vent souffle plus fort, que font les ailes ?',
    guesses:['Elles tournent plus vite','Elles ralentissent'], action:'Fais souffler le vent',
    results:['Les ailes tournent doucement.','Les ailes tournent plus vite.'],
    why:'L’air en mouvement pousse les ailes du moulin. On appelle cet air le vent.'
  },
  shadowSize: {
    title:'La lampe du piaf', question:'Près du mur, comment sera l’ombre du piaf ?', compare:'Quand le piaf se rapproche de la lampe, comment sera son ombre ?',
    guesses:['Grande','Petite'], action:'Rapproche le piaf de la lampe',
    results:['Le piaf est près du mur. Son ombre est petite.','Le piaf est près de la lampe. Son ombre est grande.'],
    why:'Le piaf bloque une partie de la lumière. Près de la lampe, il cache la lumière sur une plus grande partie du mur.'
  },
  paint: {
    title:'Les pots de peinture', question:'Du jaune avec du bleu, ça donne quoi ?', compare:'Du jaune avec du rouge, ça donne quoi ?',
    guesses:['Du vert','De l’orange'], action:'Mélange les peintures',
    results:['Avec ce bleu et ce jaune, on obtient du vert.','Avec ce rouge et ce jaune, on obtient de l’orange.'],
    why:'Les petits grains colorés des deux peintures se mélangent. La couleur dépend aussi de la quantité de chaque peinture.'
  },
  vibrations: {
    title:'La corde qui chante', question:'Quel son fait cette corde ?', compare:'Si on raccourcit la partie qui vibre, quel son fera-t-elle ?',
    guesses:['Un son grave','Un son aigu'], action:'Pince la corde',
    results:['La longue corde fait un son grave.','La partie courte fait un son plus aigu.'],
    why:'La corde fait vibrer l’air. À tension égale, une partie plus courte de la même corde vibre plus vite.'
  },
  ramp: {
    title:'La petite pente', question:'Où va s’arrêter la voiture ?', compare:'Si on la lâche de plus haut, où va-t-elle s’arrêter ?',
    guesses:['Près de la pente','Loin de la pente'], action:'Lâche la voiture',
    results:['La voiture s’arrête près de la pente.','Cette fois, elle roule plus loin.'],
    why:'En partant de plus haut, la voiture arrive plus vite en bas. Les frottements la ralentissent ensuite.'
  },
  solar: {
    title:'La lampe solaire', question:'Avec le panneau caché, la lampe…', compare:'Si le soleil éclaire le panneau, la lampe…',
    guesses:['Reste éteinte','S’allume'], action:'Essaie la lampe',
    results:['Sans lumière sur le panneau, la lampe reste éteinte.','Le panneau éclairé fait briller la lampe.'],
    why:'Ce panneau transforme la lumière en électricité pour la lampe. Ici, il n’y a pas de batterie.'
  },
  globe: {
    title:'Jour et nuit', question:'Que voit le piaf face au Soleil ?', compare:'Après un demi-tour de la Terre, que voit le piaf ?',
    guesses:['Le jour','La nuit'], action:'Tourne la Terre',
    results:['Du côté éclairé, il fait jour chez le piaf.','À présent, le piaf est dans la nuit.'],
    why:'La Terre tourne sur elle-même en une journée environ. Le Soleil éclaire toujours une moitié du globe.'
  }
} as const;
export type Investigation = keyof typeof investigations;
export const topics=Object.keys(investigations) as Investigation[];

export const classics=['water','mix','changes','magnet','balance','beans'] as const;
export type Trial = {second:boolean; guess:null|0|1; observed:boolean};
export const initial:Trial={second:false,guess:null,observed:false};
export function resume(raw:string|null):Trial{
  try {
    const data=JSON.parse(raw??'null');
    if(typeof data?.second==='boolean' && typeof data.observed==='boolean' &&
      (data.guess===0||data.guess===1||(!data.observed&&data.guess===null))){
      return {second:data.second,guess:data.guess,observed:data.observed};
    }
  }catch{ /* Ignore an unreadable local save. */ }
  return initial;
}

export function actionFor(topic:Investigation,second:boolean){
  return topic==='shadowSize'&&!second?'Allume la lampe':investigations[topic].action;
}

export function promptFor(topic:Investigation,trial:Trial,advanced:boolean){
  const lab=investigations[topic];
  if(trial.observed){
    const result=lab.results[Number(trial.second)];
    return advanced && trial.second ? lab.results[0]+' '+result+' '+lab.why : result;
  }
  if(trial.guess!==null)return actionFor(topic,trial.second)+' !';
  if(advanced&&trial.second)return lab.results[0]+' '+lab.compare;
  return trial.second ? lab.compare : lab.question;
}
