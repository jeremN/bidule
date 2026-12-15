export const riddles = {
  chat:['J’ai des moustaches et je ronronne.', 'Je grimpe aux arbres.'],
  chien:['Je remue la queue et je rapporte la balle.', 'J’aboie pour prévenir mes amis.'],
  vache:['J’ai des sabots et je meugle.', 'Je donne du lait et je fais meuh.'],
  cochon:['J’ai un groin et j’aime la boue.', 'Ma queue fait une boucle.'],
  mouton:['Je broute de l’herbe et je porte un manteau de laine.', 'On utilise ma laine pour faire des pulls.'],
  canard:['Je nage sur la mare.', 'J’ai un bec plat et des pattes palmées.']
};

export const places = [
  ['/foret','dans la forêt','au pied d’un arbre'],
  ['/port','au port','sur le pont d’un bateau'],
  ['/lune-mars','sur la Lune','au fond d’un cratère']
] as const;

export const treasures = [
  [2,'un parapluie','Le parapluie s’ouvre et s’envole !','Où va le parapluie ?','Qui va le rattraper et comment ?'],
  [5,'une clé','La clé se met à chanter !','Que dit la chanson ?','Quelle porte la clé ouvre-t-elle ? Et derrière ?'],
  [4,'un crayon','Le crayon dessine tout seul !','Que dessine le crayon ?','Le dessin prend vie ! Que se passe-t-il ensuite ?']
] as const;

export function tale(hero:string,place:number,object:number){
  const [,where,spot]=places[place];
  const [,name,twist]=treasures[object];
  return hero+' part en promenade '+where+'. Soudain, '+spot+', '+hero.toLowerCase()+' trouve '+name+'. '+twist;
}
