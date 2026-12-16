import type {Question} from './questions';

type Quiz={ask:string;answers:string[];key:number;line:number;why:string};
type Tale={
  title:string;art:Question['id'];lines:string[];literal:Quiz;infer:Quiz;
  events:[string,string,string];fix:[string,string][];rule:string;
  imagine:string;starts:string[];words:string[];
};
export const phases=['Je repère','Je comprends','Je raconte','Je corrige','J’invente'];
export const tales:Tale[]=[
  {title:'Le passager du bassin',art:'boat',lines:[
    'Le piaf pose son voilier rouge sur le bassin du parc.',
    'Un coup de vent le pousse au milieu de l’eau.',
    'Sur le pont, une coccinelle replie ses ailes mouillées.',
    'Le piaf attend que le bateau revienne au bord et tend une brindille.',
    'La petite passagère grimpe dessus et gagne la pelouse.'],
    literal:{ask:'Où le voilier se retrouve-t-il après le coup de vent ?',answers:['Sous le banc.','Au milieu du bassin.','Dans l’herbe.'],key:1,line:1,why:'Le vent a éloigné le voilier du bord.'},
    infer:{ask:'Pourquoi le piaf tend-il une brindille ?',answers:['Pour aider la coccinelle à sortir.','Pour faire un nouveau mât.','Pour mesurer le bassin.'],key:0,line:4,why:'La brindille sert de petit pont à la passagère aux ailes mouillées.'},
    events:['Le voilier s’éloigne.','Le piaf tend une brindille.','La coccinelle rejoint la pelouse.'],
    fix:[['Les','les'],['ailes','aile'],['sont','est'],['mouillées.','mouillée.']],rule:'Le groupe « Les ailes » est au pluriel. Pense à la majuscule, au verbe et à la fin de l’adjectif.',
    imagine:'Imagine ce que fait la coccinelle quand ses ailes sont sèches.',starts:['La coccinelle','Elle'],words:['s’envole','cherche','une fleur','le bateau']},
  {title:'Le concert sous la pluie',art:'rain',lines:[
    'Ce matin, la pluie tambourine sur le parapluie du piaf.',
    'Sur la place, Zoé frappe deux fois dans ses mains.',
    'Le piaf lui répond en tapant deux fois des bottes dans une flaque.',
    'Zoé recommence, cette fois avec trois petits coups.',
    'Trois gerbes d’eau jaillissent et les deux amis éclatent de rire.'],
    literal:{ask:'Que fait Zoé en arrivant sur la place ?',answers:['Elle ouvre un parapluie.','Elle saute dans une flaque.','Elle frappe deux fois dans ses mains.'],key:2,line:1,why:'C’est Zoé qui commence le jeu en frappant des mains.'},
    infer:{ask:'Pourquoi voit-on trois gerbes d’eau à la fin ?',answers:['Trois enfants arrivent.','Le piaf imite le rythme de Zoé.','Le parapluie tombe.'],key:1,line:3,why:'Le piaf répond avec ses bottes au même nombre de coups.'},
    events:['Zoé frappe deux fois.','Le piaf tape deux fois des bottes.','Zoé passe à trois coups.'],
    fix:[['Zoé','zoé'],['frappe dans','frappent dans'],['ses mains.','ses main.']],rule:'Zoé est seule. Le verbe se termine par « e ». Ses deux mains prennent un « s ».',
    imagine:'À ton tour, invente un autre rythme pour les deux amis.',starts:['Zoé','Le piaf'],words:['tape','quatre fois','sur','un banc']},
  {title:'La fenêtre de Lina',art:'plant',lines:[
    'Lina offre au piaf un pot rempli de terre et lui confie une graine.',
    'Le piaf la plante, arrose la terre et pose le pot près de la fenêtre.',
    'Chaque matin, il dessine ce qu’il voit sur une nouvelle page.',
    'Le cinquième matin, il sort enfin son crayon vert.',
    'Sur la page apparaissent une petite tige et deux feuilles.'],
    literal:{ask:'Où le piaf pose-t-il le pot ?',answers:['Près de la fenêtre.','Au fond du jardin.','Dans une armoire.'],key:0,line:1,why:'Le pot est près de la fenêtre.'},
    infer:{ask:'Pourquoi le crayon vert devient-il utile ?',answers:['Lina peint le pot.','La terre a disparu.','Une pousse est sortie de terre.'],key:2,line:4,why:'Le piaf dessine pour la première fois la tige et les feuilles.'},
    events:['Lina offre un pot.','Le piaf plante la graine.','Le piaf dessine deux feuilles.'],
    fix:[['Deux','deux'],['petites','petite'],['feuilles','feuille'],['apparaissent.','apparaît.']],rule:'Il y a deux feuilles. Le nom et l’adjectif prennent un « s », et le verbe se termine par « ent ».',
    imagine:'Que dessinera le piaf dans une semaine ?',starts:['Le piaf','La plante'],words:['dessine','porte','une fleur','trois feuilles']},
  {title:'Une drôle de répétition',art:'song',lines:[
    'Le piaf prépare une chanson pour l’anniversaire de Sami.',
    'Il ferme la porte du salon et gratte les cordes de sa guitare.',
    'À chaque refrain, un petit bruit sec lui répond derrière le rideau.',
    'Le piaf s’arrête. Le bruit cesse aussi.',
    'Deux oreilles grises dépassent du tissu. Une souris tient deux noisettes et les frappe en rythme.'],
    literal:{ask:'Pour qui le piaf prépare-t-il sa chanson ?',answers:['Pour sa sœur.','Pour Sami.','Pour une souris.'],key:1,line:0,why:'C’est bientôt l’anniversaire de Sami.'},
    infer:{ask:'Quel est le bruit derrière le rideau ?',answers:['Les noisettes qui se cognent.','La porte qui se ferme.','La pluie sur la vitre.'],key:0,line:4,why:'La souris se sert des noisettes comme d’un instrument.'},
    events:['Le piaf joue de la guitare.','Le bruit cesse.','Deux oreilles apparaissent.'],
    fix:[['La','la'],['souris','souri'],['tient','tiennent'],['deux noisettes.','deux noisette.']],rule:'Une seule souris tient les noisettes. « Souris » garde son « s » même au singulier.',
    imagine:'Imagine le concert du piaf et de la souris devant Sami.',starts:['Sami','La souris'],words:['écoute','applaudit','la chanson','avec joie']},
  {title:'Le secret du moulin',art:'wind',lines:[
    'Dans le pré, le piaf tient un moulin en papier.',
    'Ses ailes restent immobiles et les feuilles du grand arbre ne bougent pas.',
    'Le piaf se met à courir. Les ailes du moulin tournent de plus en plus vite.',
    'À bout de souffle, il s’arrête près de la barrière.',
    'Le moulin ralentit puis s’immobilise à son tour.'],
    literal:{ask:'Où le piaf s’arrête-t-il ?',answers:['Sous le grand arbre.','Devant la maison.','Près de la barrière.'],key:2,line:3,why:'Le piaf reprend son souffle près de la barrière.'},
    infer:{ask:'Pourquoi le moulin tourne-t-il pendant la course ?',answers:['La barrière bouge.','En avançant, le moulin rencontre l’air.','Le papier devient plus lourd.'],key:1,line:2,why:'Même sans vent, le moulin se déplace dans l’air quand le piaf court.'},
    events:['Les ailes sont immobiles.','Le piaf se met à courir.','Le moulin ralentit.'],
    fix:[['Les','les'],['ailes','aile'],['du moulin','du moulins'],['tournent.','tourne.']],rule:'Un seul moulin a plusieurs ailes. Ce sont les ailes qui tournent.',
    imagine:'Le vent se lève. Que se passe-t-il dans le pré ?',starts:['Le moulin','Le vent'],words:['tourne','soulève','les feuilles','très vite']},
  {title:'Le rendez-vous de la Lune',art:'stars',lines:[
    'Hier soir, le piaf a dessiné la Lune juste au-dessus du toit rouge.',
    'Ce soir, il installe son télescope au même endroit et à la même heure.',
    'Il vise le toit. Dans la lunette, il ne voit que des tuiles.',
    'Sa sœur lui conseille de regarder d’abord le ciel à l’œil nu.',
    'Un peu plus loin, la Lune brille au-dessus du grand sapin. Le piaf tourne le télescope.'],
    literal:{ask:'Où la Lune se trouvait-elle hier soir ?',answers:['Au-dessus du toit rouge.','Derrière les nuages.','Au-dessus du sapin.'],key:0,line:0,why:'Le dessin d’hier montre la Lune au-dessus du toit.'},
    infer:{ask:'Pourquoi faut-il tourner le télescope ?',answers:['Le toit a changé de couleur.','Le télescope est cassé.','La Lune apparaît ailleurs dans le ciel.'],key:2,line:4,why:'Entre les deux observations, la position apparente de la Lune a changé.'},
    events:['Le piaf dessine la Lune.','Le piaf voit les tuiles.','Sa sœur lui donne un conseil.'],
    fix:[['Sa','sa'],['sœur','sœurs'],['regarde','regardent'],['les étoiles.','les étoile.']],rule:'« Sa sœur » désigne une seule personne. Le groupe « les étoiles » est au pluriel.',
    imagine:'Imagine le prochain dessin du piaf.',starts:['Le piaf','Sa sœur'],words:['dessine','observe','la Lune','près du sapin']}
];

export function eventOrder(i:number){return [[1,2,0],[2,0,1],[2,1,0],[1,0,2],[0,2,1]][i%5];}
export function solution(t:Tale){return t.fix.map(pair=>pair[0]).join(' ');}
export function correctOrder(i:number,j:number){return (i+j)%2===0?1:0;}
export function draftHint(raw:string){
  const text=raw.trim().normalize('NFC');
  if((text.match(/\p{L}+/gu)||[]).length<2)return 'Écris au moins deux mots pour raconter la suite.';
  if(!/^\p{Lu}/u.test(text))return 'Commence par une majuscule.';
  if(!/[.!?…]$/u.test(text))return 'Ajoute un point à la fin de ta phrase.';
  return '';
}
export function storyStep(raw:string|null){return raw&&/^[1-5]$/.test(raw)?Number(raw):0;}
