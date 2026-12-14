import type { worlds } from './WorldArt';

type Riddle = readonly [typeof worlds[number]['to'], string, string, string];
export const actions: Riddle[] = [
  ['/boulangerie','Cuire','Où fait-on cuire du pain ?','Le pain cuit dans le four.'],
  ['/recyclage','Ramasser','Qui ramasse les poubelles ?','Le camion ramasse les poubelles.'],
  ['/chantier','Creuser','Qui creuse un trou dans la terre ?','La pelleteuse creuse avec son godet.'],
  ['/maison','Laver','Où peut-on laver les chaussettes ?','Le lave-linge lave les vêtements.'],
  ['/musique','Jouer','Où le piaf joue-t-il du tambour ?','Le piaf tape sur le tambour.'],
  ['/aeroport','Décoller','Qui décolle de la piste ?','L’avion décolle et monte dans le ciel.']
];
export const transport: Riddle[] = [
  ['/rail','Le train','Je roule sur des rails avec mes wagons. Qui suis-je ?','Le train s’arrête à la gare.'],
  ['/port','Le bateau','Je flotte et je transporte des caisses sur la mer.','Le bateau arrive au port.'],
  ['/mer','Le sous-marin','Je plonge sous les vagues pour voir les poissons.','Le sous-marin se déplace sous l’eau.'],
  ['/espace','La fusée','Je décolle pour aller dans l’espace.','La fusée emporte le piaf vers les étoiles.'],
  ['/ferme','Le tracteur','Je roule dans les champs et je tire la charrue.','Le tracteur aide à travailler la terre.'],
  ['/secours','Le camion de pompiers','Je suis rouge et je transporte une grande échelle.','Les pompiers déplient leur échelle pour monter.']
];
