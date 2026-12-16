export const stages=['Je rapproche','Je compare','Je cite','Je donne mon avis','Je révise'];
type Source={author:string;lines:string[];quote:number};
type Quiz={answers:string[];key:number;hint:string};
export type FilePair={
  title:string;art:'fete'|'foret'|'musique'|'rail'|'port'|'recyclage';
  docs:[Source,Source];shared:Quiz;contrast:Quiz;search:[string,string];issue:string
};
export const stories:FilePair[]=[
  {title:'Un tour de plus ?',art:'fete',docs:[
    {author:'Lina · Journal de quartier',lines:['La grande roue est restée ouverte jusqu’à 22 heures samedi.','Mon père a terminé son service à 21 heures.','Grâce à cette heure supplémentaire, nous avons enfin fait un tour ensemble.','J’aimerais que la fête se termine aussi tard chaque soir.'],quote:2},
    {author:'Noé · Lettre à la mairie',lines:['La place est juste sous nos fenêtres.','Samedi, la grande roue a tourné jusqu’à 22 heures.','Je suis monté dans la cabine bleue après le goûter.','Le soir, les annonces au micro ont empêché mon petit frère de dormir.'],quote:3}],
    shared:{answers:['Les deux enfants sont montés ensemble.','Samedi, la roue a fonctionné jusqu’à 22 heures.','La fête a fermé à 21 heures.'],key:1,hint:'Compare le jour et les heures mentionnés.'},
    contrast:{answers:['Lina apprécie la sortie en famille et Noé signale le bruit.','Noé voudrait davantage de musique.','Lina a peur du vide et Noé refuse de monter.'],key:0,hint:'Quel effet la soirée a-t-elle eu sur les deux familles ?'},
    search:['Le bénéfice pour la famille de Lina','La conséquence du bruit chez Noé'],issue:'Faut-il prolonger chaque soir l’ouverture de la grande roue ?'},
  {title:'Le chemin des sapins',art:'foret',docs:[
    {author:'Adèle · Carnet de la forestière',lines:['Le sentier des sapins est fermé pour trois jours.','Les engins transportent les troncs tombés pendant la tempête.','En fermant le passage, on évite que les promeneurs croisent les machines.','Une barrière jaune marque l’entrée.'],quote:2},
    {author:'Idris · Message au club de marche',lines:['La fermeture du sentier des sapins dure trois jours.','Sur la déviation, un escalier empêche mon amie en fauteuil de passer.','Nous avons fait demi-tour au premier virage.','Je propose de baliser aussi le chemin plat près du lac.'],quote:1}],
    shared:{answers:['Le sentier ferme pour trois jours.','Les travaux dureront un mois.','Le chemin du lac est déjà balisé.'],key:0,hint:'Quelle durée apparaît dans les deux textes ?'},
    contrast:{answers:['Adèle veut ouvrir immédiatement.','Idris estime que tous les chemins sont accessibles.','Adèle explique une précaution et Idris décrit un obstacle.'],key:2,hint:'Compare la raison de la fermeture et la difficulté sur la déviation.'},
    search:['La raison de protéger les promeneurs','L’obstacle rencontré sur la déviation'],issue:'Comment organiser la promenade pendant les travaux ?'},
  {title:'Le concert de midi',art:'musique',docs:[
    {author:'Jade · Blog de la chorale',lines:['À midi, notre groupe a joué trois morceaux dans le préau.','Le tambour a donné le signal du départ.','Des élèves qui ne venaient jamais au concert du soir nous ont écoutés.','Je voudrais jouer ici chaque vendredi.'],quote:2},
    {author:'Lou · Cahier de la bibliothèque',lines:['Ce midi, les trois morceaux joués dans le préau étaient audibles depuis notre salle.','Même fenêtres fermées, nous devions relire chaque ligne pour comprendre le récit.','La séance de lecture s’est terminée à 13 heures.','J’aimerais qu’on essaie la salle de musique.'],quote:1}],
    shared:{answers:['Les fenêtres du préau étaient fermées.','Les élèves ont chanté pendant une heure.','Trois morceaux ont été joués à midi dans le préau.'],key:2,hint:'Retrouve le nombre de morceaux et le lieu.'},
    contrast:{answers:['Lou demande un concert plus long.','Jade apprécie le nouveau public et Lou a du mal à lire.','Jade regrette que personne ne soit venu.'],key:1,hint:'Que font les élèves dans chaque lieu ?'},
    search:['La présence de nouveaux auditeurs','La difficulté à suivre le texte'],issue:'Où et quand organiser le prochain concert ?'},
  {title:'Le train du matin',art:'rail',docs:[
    {author:'Émile · Lettre du maire',lines:['Depuis lundi, le premier train part à 7 h 15 au lieu de 7 h 30.','Ce départ avancé permet de prendre la correspondance pour le lycée.','Le quai a reçu un nouvel abri.','La gare vend les billets dès 7 heures.'],quote:1},
    {author:'Tess · Témoignage dans le journal',lines:['Lundi, le premier train est passé de 7 h 30 à 7 h 15.','Je viens du village voisin en bus.','Mon bus arrive à 7 h 20, cinq minutes après le départ du train.','Je demande que les horaires soient étudiés ensemble.'],quote:2}],
    shared:{answers:['Le premier train part quinze minutes plus tôt.','Les voyageurs ont tous un bus à 7 heures.','Le train arrive à 7 h 20.'],key:0,hint:'Compare l’ancien départ au nouveau.'},
    contrast:{answers:['Émile signale un retard et Tess préfère marcher.','Tess affirme que le train ne roule plus.','Émile souligne une correspondance gagnée et Tess en perd une.'],key:2,hint:'Qui peut enchaîner ses deux transports ?'},
    search:['L’avantage pour les lycéens','Le décalage entre le bus et le train'],issue:'Comment adapter les horaires pour aider les deux groupes de voyageurs ?'},
  {title:'Les portes du port',art:'port',docs:[
    {author:'Mina · Reportage de classe',lines:['Le port a accueilli deux classes jeudi.','Depuis la passerelle, nous avons vu une grue déposer des conteneurs sur un train.','En regardant la manœuvre, j’ai compris comment les marchandises passent du bateau au rail.','Le guide portait un gilet orange.'],quote:2},
    {author:'Hugo · Bilan du guide',lines:['Jeudi, deux classes ont visité le port ensemble.','Le groupe a suivi le circuit prévu.','Nous nous sommes arrêtés devant le terminal.','Les élèves du dernier rang ne pouvaient pas entendre mes explications.'],quote:3}],
    shared:{answers:['La visite a été annulée.','Deux classes ont visité le port jeudi.','Tous les élèves ont entendu le guide.'],key:1,hint:'Compare le début des deux comptes rendus.'},
    contrast:{answers:['Mina raconte un apprentissage et Hugo relève une difficulté.','Mina n’a vu aucune grue.','Hugo affirme que tout le groupe entendait bien.'],key:0,hint:'Le bénéfice d’une élève vaut-il forcément pour tout le groupe ?'},
    search:['Ce que Mina a compris','La difficulté du dernier rang'],issue:'Faut-il renouveler la visite du port avec deux classes ensemble ?'},
  {title:'La collecte du vendredi',art:'recyclage',docs:[
    {author:'Sami · Bulletin des délégués',lines:['Vendredi, notre école a rempli huit bacs de papier.','Chaque classe avait préparé un carton.','La cour a été rangée avant midi.','Pour moi, ces huit bacs montrent que les familles se sont mobilisées.'],quote:3},
    {author:'Elsa · Note du centre de tri',lines:['Nous avons reçu les huit bacs de papier de l’école vendredi.','Deux bacs contenaient aussi des emballages plastiques.','Il a fallu séparer les matériaux à la main.','Nous pouvons prêter des affiches pour la prochaine collecte.'],quote:1}],
    shared:{answers:['Les huit bacs ne contenaient que du papier.','Le tri a été fait le lundi.','La collecte de vendredi a rempli huit bacs.'],key:2,hint:'Cherche un nombre et un jour communs.'},
    contrast:{answers:['Elsa pense que le papier ne se recycle jamais.','Sami insiste sur la participation et Elsa sur les erreurs de tri.','Sami affirme que les bacs étaient vides.'],key:1,hint:'Distingue la quantité récoltée de la qualité du tri.'},
    search:['Le jugement de Sami sur la mobilisation','Le constat précis sur le contenu des bacs'],issue:'Comment améliorer la prochaine collecte tout en gardant les familles motivées ?'}
];

export const fields=['Ma réponse','Ce que montre le texte A','Ce que montre le texte B','Ma proposition finale'];
export const checks=['Mon avis répond-il à la question ?','Ai-je expliqué les deux citations avec mes propres mots ?','Ma proposition tient-elle compte des deux points de vue ?','Ai-je vérifié les accords et la ponctuation ?'];
export function quote(story:FilePair,i:number){
  const doc=story.docs[i];
  return 'Texte '+(i?'B':'A')+' · '+doc.author+'\n« '+doc.lines[doc.quote]+' »';
}
export function draftIssue(parts:string[]){
  for(const [i,title] of fields.entries()){
    const s=parts[i]?.trim().normalize('NFC')||'';
    const prefix=title+' · ';
    if((s.match(/\p{L}+/gu)||[]).length<2)return prefix+'Développe ton idée en une phrase.';
    if(!/^([«“"]\s*)?\p{Lu}/u.test(s))return prefix+'Pense à la majuscule initiale.';
    if(!/[.!?…][»”"]?$/u.test(s))return prefix+'Ajoute la ponctuation finale.';
  }
  return '';
}
export function essay(story:FilePair,parts:string[]){
  const [opinion,a,b,end]=parts.map(s=>s.trim());
  return [story.title+' — Mon avis',story.issue,opinion,quote(story,0),a,quote(story,1),b,end].join('\n\n')+'\n';
}
