export const scenes=[
  ['Ma tour est tombée.','Je suis triste.','Tu veux me raconter ce qui s’est passé ?','On la reconstruit ensemble ?'],
  ['On a pris mon camion.','Je suis en colère.','Tu peux me dire ce qui te dérange.','On peut demander à jouer chacun son tour.'],
  ['Le tonnerre gronde.','J’ai peur.','Je reste près de toi si tu veux.','On va chercher un adulte ensemble ?'],
  ['J’ai réussi mon puzzle !','Je suis content !','Raconte-moi comment tu as fait !','On fait un autre puzzle ensemble ?']
] as const;
export const feelings=[1,2,3,0];
export const moods=['La joie','La tristesse','La colère','La peur'];

export const organs=[
  ['Le cœur','Qui bat dans ta poitrine ?','Qui envoie le sang dans ton corps ?','Le cœur fait circuler le sang. Pose la main sur ta poitrine. Sens-tu les battements ?'],
  ['Les poumons','Qui se remplit d’air quand tu inspires ?','Où l’oxygène de l’air passe-t-il dans le sang ?','Les poumons nous aident à respirer. Inspire doucement et sens ta poitrine se soulever.'],
  ['Le cerveau','Qui se trouve dans ta tête et t’aide à réfléchir ?','Qui t’aide à te souvenir d’une chanson ?','Le cerveau t’aide à penser et à bouger. Essaie de te rappeler une chanson.'],
  ['L’estomac','Dans quelle poche de ton ventre arrive ta bouchée ?','Qui mélange les aliments dans ton ventre ?','L’estomac brasse les aliments pour aider à les digérer. Mime ce mélange avec tes mains.']
] as const;

export const crossings=[
  {green:false,traffic:false,ready:false,story:'Le bonhomme est rouge. La route est vide.'},
  {green:true,traffic:false,ready:true,story:'Feu piéton vert. L’adulte vérifie et dit « On y va ».'},
  {green:false,traffic:true,ready:false,story:'Le bonhomme est rouge. Une voiture arrive.'},
  {green:true,traffic:true,ready:false,story:'Le bonhomme est vert, mais une voiture arrive encore.'},
  {green:true,traffic:false,ready:false,story:'Le bonhomme est vert. L’adulte regarde encore des deux côtés.'},
  {green:true,traffic:false,ready:true,story:'Au vert, l’adulte regarde des deux côtés et dit « La rue est libre, on y va ».'}
] as const;

export function crossingRule(scene:typeof crossings[number]){
  if(!scene.green)return 'Au rouge, on attend sur le trottoir, même si la route semble vide.';
  if(scene.traffic)return 'La voiture roule encore. On reste sur le trottoir avec l’adulte.';
  if(!scene.ready)return 'On attend que l’adulte ait vérifié et nous dise de traverser.';
  return 'On traverse en marchant sur le passage piéton, main dans la main, en continuant à regarder.';
}
