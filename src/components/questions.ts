import type {Investigation,classics} from './science';

type Destination={experiment:Investigation|typeof classics[number];world:'/meteo'|'/eau'|'/energie'|'/musique'|'/port'|'/potager'|'/orbite'};
type Wonder=Destination&{
  id:string;question:string;answer:string;action:string;steps:readonly [string,string,string];
  together:string;more:string;reference:string
};
export const questions=[
  {id:'rain',question:'Pourquoi il pleut ?',
    answer:'Dans les nuages, de toutes petites gouttes peuvent se réunir. Quand elles sont assez grosses, elles tombent en pluie.',
    action:'Suivre une goutte',steps:['De minuscules gouttes flottent dans le nuage.','Des gouttes se rejoignent et grossissent.','Les grosses gouttes tombent vers le sol.'],
    together:'Un jour de pluie, regarde une vitre depuis la maison. Suis deux gouttes qui se rejoignent. Que fait la grosse goutte ?',
    more:'Quand l’air humide se refroidit, de la vapeur d’eau se transforme en gouttelettes. Celles-ci peuvent se réunir dans le nuage. Certaines pluies viennent aussi de cristaux de glace qui fondent en descendant.',
    reference:'USGS, Le cycle de l’eau',experiment:'changes',world:'/eau'},
  {id:'rainbow',question:'Qui fait l’arc-en-ciel ?',
    answer:'La lumière du Soleil contient beaucoup de couleurs. Les gouttes de pluie les séparent et on voit un arc coloré.',
    action:'Voir les couleurs',steps:['Des gouttes de pluie restent dans l’air.','La lumière vient de derrière nous.','Les couleurs apparaissent devant nous, du rouge au violet.'],
    together:'Après une averse, avec un adulte, tourne le dos au Soleil et regarde vers la pluie. Y a-t-il un arc coloré ?',
    more:'En entrant dans une goutte, la lumière change de direction. Les couleurs ne sont pas toutes déviées de la même façon. La lumière se réfléchit dans la goutte, puis ressort. Beaucoup de gouttes dessinent ensemble l’arc que l’on voit.',
    reference:'NOAA SciJinks, What Causes a Rainbow?',experiment:'paint',world:'/meteo'},
  {id:'wind',question:'Le vent, c’est quoi ?',
    answer:'C’est de l’air qui se déplace. Tu ne vois pas l’air, mais tu peux voir ce qu’il fait bouger.',
    action:'Faire souffler le vent',steps:['Les ailes du moulin restent immobiles.','Le vent pousse les ailes.','Les ailes ont tourné. Suis la rouge !'],
    together:'Agite doucement une feuille de papier près de ta main. Sens-tu l’air bouger ? Essaie avec une feuille plus grande.',
    more:'Le Soleil ne chauffe pas toute la surface terrestre de la même manière. Des différences de température et de pression se forment. L’air se déplace entre les régions où la pression est différente.',
    reference:'Météo-France, Le vent',experiment:'wind',world:'/energie'},
  {id:'shadow',question:'Mon ombre peut-elle bouger toute seule ?',
    answer:'Le dessin a une erreur ! L’ombre lève les ailes, mais le piaf les garde baissées. Une ombre change quand on bouge ou quand la lumière change.',
    action:'Vérifier avec la lampe',steps:['Le piaf cache une partie de la lumière. Une ombre apparaît sur le mur.','Le piaf se rapproche de la lampe. Son ombre grandit.','Il repart vers le mur. Son ombre devient plus petite.'],
    together:'Avec un adulte, éclaire un mur avec une lampe. Passe la main dans le faisceau et écarte les doigts. Comment change l’ombre ?',
    more:'Un objet opaque empêche une partie de la lumière d’atteindre le mur. Même si l’objet reste immobile, déplacer la lampe ou le mur peut modifier la forme et la position de son ombre.',
    reference:'OpenStax, University Physics, volume 3, chapitre 1',experiment:'shadowSize',world:'/energie'},
  {id:'song',question:'D’où vient ma voix ?',
    answer:'Quand tu chantes, l’air qui sort de tes poumons fait vibrer deux petits plis dans ta gorge. Ce sont tes cordes vocales.',
    action:'Voir ce qui vibre',steps:['Le piaf prend de l’air.','Il chante. Les cordes vocales vibrent dans sa gorge.','Il arrête de chanter. Les vibrations de sa voix s’arrêtent.'],
    together:'Pose deux doigts très légèrement sur ta gorge, sans appuyer. Fais « mmm » doucement, puis arrête. Sens-tu la différence ?',
    more:'Les cordes vocales sont deux plis dans le larynx. Le passage de l’air peut les faire vibrer. La bouche, la langue et les lèvres modifient ensuite les sons pour former des mots.',
    reference:'NIDCD, Taking Care of Your Voice',experiment:'vibrations',world:'/musique'},
  {id:'boat',question:'Pourquoi un bateau flotte ?',
    answer:'L’eau pousse le bateau vers le haut. Sa coque creuse lui permet de déplacer assez d’eau pour que cette poussée le porte.',
    action:'Charger le bateau',steps:['La coque vide flotte sur l’eau.','On ajoute une caisse. Le bateau s’enfonce un peu.','Avec deux caisses, il déplace encore plus d’eau.'],
    together:'Avec un adulte, pose un bol léger en plastique dans un fond d’eau. Ajoute un peu d’eau dans le bol et regarde son bord. Videz le récipient ensemble après le jeu.',
    more:'Le bateau déplace de l’eau. La poussée vers le haut est égale au poids de cette eau déplacée. Quand le bateau flotte sans monter ni descendre, cette poussée équilibre son poids.',
    reference:'OpenStax, University Physics, volume 1, § 14.4',experiment:'water',world:'/port'},
  {id:'bee',question:'Pourquoi l’abeille va sur les fleurs ?',
    answer:'Elle vient chercher du nectar sucré et du pollen pour se nourrir. En allant d’une fleur à l’autre, elle emporte du pollen.',
    action:'Suivre l’abeille',steps:['L’abeille se pose sur une fleur.','Des grains de pollen restent collés à ses poils.','Elle dépose un peu de pollen sur une autre fleur.'],
    together:'Avec un adulte, observe les fleurs de loin, sans toucher les insectes. Combien de fleurs visite la même abeille ?',
    more:'Quand du pollen atteint la partie réceptrice d’une fleur de la même espèce, une fécondation peut suivre. La plante peut alors former des graines. Ce transport du pollen s’appelle la pollinisation.',
    reference:'OpenStax, Biology 2e, § 32.2',experiment:'beans',world:'/potager'},
  {id:'plant',question:'Comment une graine se réveille ?',
    answer:'Quand la graine a assez d’eau, d’air et la bonne température, elle peut commencer à pousser. Une petite racine sort souvent en premier.',
    action:'Voir pousser la graine',steps:['La graine absorbe de l’eau.','Quelques jours passent. Une petite racine sort.','La tige grandit et les premières feuilles se déplient.'],
    together:'Avec un adulte, repère une petite plante dans un pot. Dessine-la aujourd’hui puis dans quelques jours. Une nouvelle feuille est-elle apparue ?',
    more:'La germination utilise d’abord les réserves de la graine. Les besoins varient selon les espèces. Quand les feuilles se développent, elles utilisent la lumière pour fabriquer des sucres à partir d’eau et de dioxyde de carbone.',
    reference:'OpenStax, Biology 2e, § 32.2 et chapitre 8',experiment:'beans',world:'/potager'},
  {id:'stars',question:'Où vont les étoiles le jour ?',
    answer:'Elles brillent toujours ! Le jour, la lumière du Soleil rend le ciel si clair que les autres étoiles deviennent très difficiles à voir.',
    action:'Attendre la nuit',steps:['Il fait jour. La lumière du ciel cache les autres étoiles.','Le soir, le ciel s’assombrit. Quelques étoiles apparaissent.','Quand il fait bien noir, on en voit beaucoup plus.'],
    together:'Avec un adulte, regarde le ciel après le coucher du Soleil, puis un peu plus tard. Vois-tu davantage de petits points lumineux ?',
    more:'Notre Soleil est une étoile beaucoup plus proche que les autres. L’air diffuse sa lumière dans toutes les directions. Quand la Terre tourne et que le Soleil passe sous l’horizon, le ciel s’assombrit progressivement.',
    reference:'NASA Space Place, Why Is the Sky Blue?',experiment:'globe',world:'/orbite'}
] as const satisfies readonly Wonder[];
export type Question=typeof questions[number];

export function narration(q:Question){return q.question+' '+q.answer;}
export function surprise(current:number,random=Math.random){
  const next=Math.floor(random()*(questions.length-1));
  return next>=current?next+1:next;
}
