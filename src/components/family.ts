import type { Game } from './progress';

type Sheet={
  title:string; goal:string; material:string; start:string;
  steps:readonly [string,string,string]; prompt:string; trace:string;
  games:readonly [Game,Game,Game];
};
export const rhythm=['mains','mains','genoux','mains'] as const;
export const family=[
  {title:'Le défilé des animaux',goal:'Mimer, écouter et décrire un déplacement.',
    material:'Deux peluches ou deux animaux imaginaires.',
    start:'Dégagez un petit chemin. Marchez lentement, chacun votre tour. On peut aussi faire avancer deux doigts sur la table.',
    steps:[
      'Fais de petits pas de canard. Quand je dis « stop », reste immobile. À toi de donner le signal !',
      'Avance comme un chat, puis comme un canard. Fais deviner à ton partenaire quel animal passe en premier.',
      'Place un jouet au départ et un autre à l’arrivée. Guide le chat avec des mots, puis inversez les rôles.'
    ],prompt:'Comment reconnais-tu le canard sans entendre son cri ?',
    trace:'Dessine les pas du chat et les pas du canard sur deux chemins différents.',
    games:['animals','ordinal','parkMap']},
  {title:'Le chantier des coussins',goal:'Suivre un parcours et compter les livraisons.',
    material:'Deux coussins, une boîte vide et quelques paires de chaussettes roulées.',
    start:'Posez les coussins sur les côtés d’un passage dégagé. La boîte est la benne. Les chaussettes sont les pierres à transporter, en marchant ou sur une table.',
    steps:[
      'Prends une pierre. Passe entre les deux coussins et dépose-la dans la benne. Fais encore un voyage.',
      'Livre quatre pierres en deux voyages. À chaque arrivée, compte ce que contient la benne.',
      'La benne contient deux pierres. Il en faut six. Prévois le chargement, apporte-le et vérifie avec ton partenaire.'
    ],prompt:'Comment pourrais-tu faire moins de voyages ?',
    trace:'Dessine le chemin du camion et une pierre pour chaque livraison du premier jeu.',
    games:['transport','measure','busStop']},
  {title:'L’arbre dans le vent',goal:'Observer, comparer et raconter un changement.',
    material:'Une feuille de papier et, si possible, un arbre visible depuis la fenêtre.',
    start:'Regardez les branches ou agitez doucement le papier pour créer un courant d’air. Assis ou debout, levez les bras comme des branches.',
    steps:[
      'Le vent souffle, remue les mains. Le vent se calme, laisse-les reposer. À toi de faire le vent avec le papier.',
      'Montre une petite brise puis un grand vent avec tes bras. Quel geste correspond à ce que tu vois dehors ?',
      'Prévois ce que fera une bande de papier quand on l’évente. Compare une brise et un vent plus fort, puis raconte ce que tu as vu.'
    ],prompt:'Qu’est-ce qui te permet de savoir que l’air bouge ?',
    trace:'Ajoute les branches et les feuilles de chaque arbre, au calme puis dans le vent.',
    games:['bulletin','changes','rolling']},
  {title:'L’écho du piaf',goal:'Écouter, mémoriser et inventer un rythme.',
    material:'Les mains, les genoux et une voix douce.',
    start:'Asseyez-vous face à face. Un rond veut dire « frappe dans les mains ». Un trait veut dire « touche tes genoux ». Faites une démonstration lentement.',
    steps:[
      'Frappe deux fois dans les mains. Écoute ton partenaire refaire le même rythme. Échangez les rôles.',
      'Joue le modèle de gauche à droite. Mains, mains, genoux, mains. À ton partenaire de le répéter.',
      'Invente quatre gestes avec les deux signes. Dessine ta suite et fais-la jouer à ton partenaire. Vérifiez ensemble.'
    ],prompt:'Peux-tu garder les mêmes gestes en allant plus lentement ?',
    trace:'Dessine un rond ou un trait dans chaque case pour écrire ton rythme.',
    games:['echo','melody','soundHunt']},
  {title:'Les vitraux de papier',goal:'Composer un motif et décrire une rotation.',
    material:'Quatre carrés de papier de même taille préparés par un adulte et un crayon.',
    start:'Tracez une diagonale sur chaque carré et coloriez une des deux moitiés. Installez les quatre pièces sur une table. On peut aussi simplement dessiner les motifs.',
    steps:[
      'Choisis deux carrés. Mets les pointes colorées l’une contre l’autre. Quelle forme vois-tu ?',
      'Place les quatre carrés en deux rangées. Tourne les pièces pour réunir les coins colorés au milieu.',
      'Invente un vitrail. Ton partenaire regarde, puis ferme les yeux. Tourne une pièce. Peut-il retrouver la première image ?'
    ],prompt:'Qu’est-ce qui change quand tu tournes un carré ?',
    trace:'Colorie une moitié de chaque carré. Reproduis le même motif sur le deuxième vitrail.',
    games:['shapes','mosaic','stainedGlass']},
  {title:'La tournée des chaussettes',goal:'Associer, trier et expliquer son choix.',
    material:'Trois paires de chaussettes différentes et un panier.',
    start:'Mélangez les chaussettes sur un tapis. Installez le panier à quelques pas, ou à portée de main pour jouer assis.',
    steps:[
      'Choisis une chaussette et retrouve sa jumelle. Porte la paire au panier. Recommence avec une autre.',
      'Range les chaussettes par taille. Mélange-les, puis trie-les par couleur. Explique ce qui a changé.',
      'Ferme les yeux pendant que ton partenaire cache une chaussette. Refais les paires et décris la chaussette manquante.'
    ],prompt:'Quels indices t’ont aidé à retrouver les deux mêmes ?',
    trace:'Ajoute des rayures, des points ou des couleurs pour former deux paires.',
    games:['socks','satchel','retell']}
] as const satisfies readonly Sheet[];
