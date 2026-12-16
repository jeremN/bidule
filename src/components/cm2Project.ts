import {works} from './cm1Culture.ts';

export const subjects=['Info ou rumeur ?','Mon exposition','Welcome to our show!','Prêt pour la sixième'];
function task(ask:string,answers:string[],key:number,hint:string,why:string){
  return {ask,answers,key,hint,why};
}
export const sources=[
  ['Message anonyme · 10 juin','Expo annulée demain ! Partage vite !'],
  ['Affiche du collège · 3 juin','Exposition de la classe le 11 juin à 14 h au gymnase.'],
  ['Direction du collège · 10 juin','Gymnase indisponible. L’exposition du 11 juin à 14 h est déplacée au CDI.'],
  ['Professeure documentaliste · 10 juin','Je vous attends demain à 14 h au centre de documentation et d’information (CDI) pour découvrir les œuvres.']
];
export const news=[
  task('Quel document annonce une annulation sans donner son auteur ?',sources.map(s=>s[0]),0,'Cherche la personne qui signe chaque annonce.','On ignore qui écrit ce message. Avant de le transmettre, vérifie son origine et son contenu.'),
  task('Pourquoi l’affiche du collège peut-elle induire en erreur ?', ['Elle ne donne pas d’heure.','Elle date d’avant le changement de salle.','Elle est anonyme.'],1,'Compare la date de publication et la date de l’exposition.','Une affiche authentique peut être dépassée. Le 10 juin, la direction annonce un changement.'),
  task('Quel autre témoignage confirme le nouveau lieu annoncé par la direction ?', ['Le message anonyme','L’affiche du 3 juin','La professeure documentaliste'],2,'Qui travaille dans la salle où aura lieu la visite ?','La documentaliste et la direction indiquent le même lieu et le même horaire.'),
  task('Quelle annonce vérifiée enverrais-tu à la classe ?', ['Expo au gymnase selon l’affiche.','La direction et la documentaliste confirment l’expo au CDI le 11 juin à 14 h.','Expo annulée !'],1,'Cite tes sources et garde les informations qu’elles confirment.','Tu as recoupé les informations. Rien à envoyer en vrai, le collège et ces messages sont imaginaires.')
];

export const titles=['La mer en mouvement','Petits bateaux, grands dangers','Au loin, à l’horizon'];
export const captions=[
  ['Suis la courbe de la vague au-dessus des rameurs.','Compare le sommet du mont Fuji avec la crête blanche.','Cherche les longues barques au creux de la vague.'],
  ['Cherche la trombe marine au loin.','Regarde le mât brisé du bateau.','Repère les requins au premier plan.']
];
export const choices=[titles,works.map(w=>w.artist),...captions];
export function validShow(s:string){return /^[0-2][01][0-2][0-2]$/.test(s);}
export function readShow(s:string|null){return s&&validShow(s)?s.split('').map(Number):[0,0,0,0];}
export function display(show:number[]){
  return [show[1],1-show[1]].map(i=>({...works[i],index:i,caption:captions[i][show[i+2]]}));
}
export function leaflet(show:number[]){
  return [titles[show[0]],...display(show).map(w=>[w.title,w.artist,w.date,w.technique,w.caption,w.credit].join('\n'))].join('\n\n');
}
export const lines=['Look at the big wave and the small boats.','Can you see the sharks near the boat?'];
export function speech(first:number){
  return ['Welcome to our art show!','Our pictures are about the sea.',lines[first],lines[1-first]];
}
export function visitors(first:number){
  return [
    task('What is your show about?', ['It is about the sea.','It is at two o’clock.','There are two pictures.'],0,'What … about demande le sujet.','La visite parle de la mer.'),
    task('What can I see in the first picture?', ['A big wave and small boats.','Sharks near a boat.','A forest.'],first,'Regarde le premier tableau de ta visite.','First signifie premier. Décris un détail que tu vois.'),
    task('When does the show start?', ['In the library.','On a boat.','At two o’clock.'],2,'When demande le moment. La visite commence à 14 h.','À deux heures de l’après-midi se dit « at two o’clock in the afternoon ».')
  ];
}
export const agenda=[
  ['Lundi 9 juin','17 h · 20 min libres'],
  ['Mardi 10 juin','17 h · 10 min libres'],
  ['Mercredi 11 juin','9 h · Maths, salle 12. Apporter un compas.'],
  ['','11 h · Anglais, salle 6. Apporter le cahier.'],
  ['','14 h · Expo, CDI. Apporter les notices.']
];
export const items=['Compas','Maillot de bain','Cahier d’anglais','Notices des œuvres','Flûte'];
export function bag(selected:number[]){
  if(selected.some(i=>i===1||i===4))return 'Retire le matériel des cours absents du programme.';
  return [0,2,3].every(i=>selected.includes(i))?'':'Relis la liste de chaque cours. Il manque du matériel.';
}
export const plan=[
  task('Les notices demandent 20 min. Ensuite, il faut répéter 10 min. Comment être prêt mercredi ?', ['Tout faire mardi soir','Préparer lundi, répéter mardi','Répéter lundi, préparer mardi'],1,'Compare le temps libre de chaque soir aux durées nécessaires.','Le lundi suffit pour écrire les notices. Le mardi, il reste juste le temps de répéter.'),
  null,
  task('Mercredi, tu sors des maths. Où dois-tu aller pour le prochain cours ?', ['Au CDI','En salle 12','En salle 6'],2,'Lis la ligne de 11 h.','Le professeur d’anglais t’attend en salle 6. Tu iras au CDI après le déjeuner.'),
  task('Tu ne trouves pas le CDI et la visite commence bientôt. Que faire ?', ['Demander le chemin à la vie scolaire','Attendre seul dans la salle de maths','Rentrer chez toi'],0,'Cherche un adulte du collège qui peut te guider.','Les personnels de la vie scolaire peuvent t’orienter. Entraîne-toi à demander le chemin avec un proche.')
];
