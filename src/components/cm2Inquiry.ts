export const subjects=['La vallée se transforme','Du village au musée','La fonte des glaçons','La piste des bolides'];

function task(ask:string,answers:string[],key:number,hint:string,why:string){
  return {ask,answers,key,hint,why};
}
export const history=[
  task('Quel bâtiment apparaît entre 1830 et 1870 près de la rivière ?',['La gare','La filature','Le moulin'],1,'Cherche la grande cheminée en briques.','Dans cette usine, des machines transforment les fibres en fil. Au XIXᵉ siècle, beaucoup de filatures utilisent la vapeur.'),
  task('Le charbon arrive par train dès 1890. À quoi sert-il dans la filature ?',['Chauffer l’eau de la machine à vapeur','Fabriquer le coton','Éclairer les wagons avec des panneaux solaires'],0,'Une chaudière produit de la vapeur.','La vapeur entraîne les machines. Le travail de nombreux ouvriers se concentre dans les usines.'),
  task('Quel indice suggère que de nouvelles familles peuvent vivre près de l’usine ?',['La rivière existe toujours','Le train arrive','Une rangée de maisons apparaît'],2,'Observe les toits rouges.','Le village s’agrandit. Au XIXᵉ siècle, des familles quittent la campagne pour travailler dans les villes. C’est l’exode rural.'),
  task('Quelle affirmation faudrait-il vérifier dans une autre source ?',['Tous les habitants travaillent à la filature','La voie ferrée passe devant l’usine','Le village a grandi'],0,'Le dessin montre des bâtiments. Connais-tu les métiers de chaque famille ?','Un recensement avec les professions aiderait à vérifier cette idée. Le dessin seul ne donne pas les métiers.')
];
export const dates=['1830','1870','1890'];
export const records=['Un moulin au bord de l’eau, une maison et des prés.','Une filature avec sa cheminée près du moulin. Plusieurs maisons le long du chemin.','Une nouvelle rangée de maisons, des rails et une gare devant la filature.'];
export const journeys=[
  {name:'Car direct',legs:[{name:'Car',minutes:32},{name:'Marche',minutes:5}],cost:3},
  {name:'Par la gare',legs:[{name:'Marche',minutes:8},{name:'Attente',minutes:4},{name:'Train',minutes:12},{name:'Marche',minutes:5}],cost:5},
  {name:'À vélo',legs:[{name:'Piste cyclable',minutes:45}],cost:0}
];
export const travel=[
  task('Quel trajet est le plus rapide de porte à porte ?',['Car direct','Par la gare','À vélo'],1,'Additionne tous les temps, y compris l’attente.','Par la gare, compte 8 + 4 + 12 + 5 = 29 minutes, contre 37 en car et 45 à vélo.'),
  task('Tu disposes de 3 € et de 40 minutes. Quel trajet convient ?',['À vélo','Par la gare','Car direct'],2,'Vérifie à la fois le prix et la durée.','Le car coûte 3 € et le trajet dure 37 minutes. Le train dépasse ton budget et le vélo prend trop de temps.'),
  task('Le train a 15 minutes de retard. Quel trajet devient le plus rapide ?',['Car direct','Par la gare','À vélo'],0,'Ajoute le retard au temps de trajet par la gare.','Le trajet par la gare passe à 44 minutes. Le car garde ses 37 minutes.'),
  task('Comment faciliter la visite aux familles des hameaux éloignés de la gare et sans voiture ?',['Ajouter un parking au musée','Relier les hameaux à la gare en navette','Fermer la piste cyclable'],1,'Pense au début du trajet.','Une navette coordonnée avec les trains facilite l’accès au réseau. Habiter loin d’un arrêt peut limiter les déplacements.')
];
export const labs=[
  {hypothesis:'Un glaçon fond plus vite dans une eau plus chaude.',controls:['Eau à 24 °C','Glaçon de 40 g'],base:['Eau à 12 °C','Glaçon de 20 g'],
   setup:'Même verre, 250 mL d’eau et glaçons du même congélateur. On mesure le temps de fonte complète.',
   unit:'min',values:[[12,13,11],[6,7,5]],questions:[
    task('Quel essai a donné la fonte la plus rapide ?',['A','B'],1,'Cherche le temps le plus court.','Le minimum est de 5 minutes dans la série B.'),
    task('Lors du deuxième essai, combien de minutes gagne-t-on dans le verre B ?',['7 min','13 min','6 min'],2,'Compare les deux nombres dans la deuxième colonne d’essais.','13 − 7 = 6 minutes. Les trois essais vont dans le sens de l’hypothèse.'),
    task('Peut-on prévoir la durée exacte pour un glaçon de 80 g ?',['Non, il faut tester cette masse','Oui, exactement 6 minutes'],0,'Relis la masse testée.','On a testé 20 g. La masse et la forme peuvent modifier la durée de fonte. Essaie une autre masse en gardant la température fixe.')
   ]},
  {hypothesis:'Après la rampe, la voiture roule plus loin sur le bois lisse que sur le tapis.',controls:['Départ à 30 cm','Bois lisse'],base:['Départ à 15 cm','Tapis'],
   setup:'Même voiture lâchée sans poussée sur la même rampe. On mesure la distance entre le pied de la rampe et l’arrêt.',
   unit:'cm',values:[[42,40,44],[96,98,94]],questions:[
    task('Sur quel sol trouve-t-on la plus grande distance ?',['Bois lisse','Tapis'],0,'Cherche la plus grande mesure.','Le record est de 98 cm sur le bois. Le tapis freine davantage cette petite voiture.'),
    task('Quelle est la moyenne des trois distances sur le bois ?',['98 cm','96 cm','94 cm'],1,'Additionne les trois mesures de B et divise par trois.','(96 + 98 + 94) ÷ 3 = 96 cm. La moyenne sur le tapis est de 42 cm. Cela appuie l’hypothèse.'),
    task('Que faudrait-il faire pour savoir si le résultat vaut aussi sur du sable ?',['Garder seulement le record','Changer les roues et le sol','Refaire les essais sur le sable à la même hauteur avec la même voiture'],2,'Pour isoler l’effet du sol, garde les autres conditions identiques.','Les mesures concernent deux sols. Il faut tester le sable pour pouvoir conclure sur ce troisième sol.')
   ]}
];
export function protocol(index:number,changes:boolean[]){
  const n=changes.filter(Boolean).length;
  if(n===0)return 'Les deux essais sont identiques. Choisis ce qui doit changer dans B.';
  if(n>1)return 'Deux choses changent. Comment savoir laquelle explique la différence ?';
  return changes[index]?'':index?'Teste le sol en gardant la hauteur de départ.':'Teste la température en gardant la même masse de glace.';
}
