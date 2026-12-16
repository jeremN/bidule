export const stages=['J’interprète','Deux indices','Je change de voix','Je rédige','Je révise'];
export type Story={
  title:string;art:'ecole'|'marche'|'mare'|'potager'|'veterinaire'|'hopital';lines:string[];
  ask:string;answers:string[];key:number;hint:string;proof:[number,number];explanation:string;
  original:string;voice:string;parts:[string,string][];rule:string;writing:string;review:string
};
export const stories:Story[]=[
  {title:'Le premier rang',art:'ecole',lines:[
    'Ce vendredi, chacun présente un objet de son choix à la classe du piaf.',
    'Derrière son bureau, Nour a posé une boîte à musique sur un foulard bleu.',
    'Au moment de se lever, elle doit tenir la boîte à deux mains tant ses doigts tremblent.',
    'Une valse s’échappe du petit couvercle doré.',
    'La maîtresse fait signe à Nour de commencer.',
    'Nour ouvre la bouche, mais il lui faut trois essais pour faire sortir le premier mot.',
    'Puis elle raconte comment son grand-père a réparé le ressort avec une vieille épingle.'],
    ask:'Que ressent probablement Nour juste avant de parler ?',answers:['De la colère contre la classe.','Le trac de parler en public.','De l’ennui pendant la valse.'],key:1,
    hint:'Observe ses mains et écoute ses premiers mots.',proof:[2,5],
    explanation:'Ses mains tremblent et sa voix hésite. Ces deux réactions suggèrent le trac.',
    original:'Elle tient sa boîte et cherche ses mots.',voice:'Nour',parts:[['Je','Elle'],['tiens','tient'],['ma boîte','sa boîte'],['et cherche','et cherchent'],['mes mots.','ses mots.']],
    rule:'Nour dit « je tiens » et « je cherche ». La boîte et les mots sont à elle, elle dit « ma » et « mes ».',
    writing:'Raconte la présentation à la première personne, comme si tu étais Nour. Fais sentir le trac sans le nommer.',review:'A-t-on compris ce que ressent Nour grâce à ses gestes et à sa voix ?'},
  {title:'Le sac sous la table',art:'marche',lines:[
    'Au marché, le piaf aide sa tante à ranger les pommes dans des cagettes.',
    'En face, Malik retourne toutes ses poches pour la quatrième fois.',
    'Le marchand de miel replie son grand parasol jaune.',
    'Une cliente lui demande le prix du dernier pot.',
    'Malik se penche sous la table et retrouve son sac de sport contre un pied en bois.',
    'Il laisse échapper un long soupir et ses épaules se détendent.',
    'Le carillon de la place sonne midi.'],
    ask:'Quel changement semble vivre Malik ?',answers:['Il passe de l’inquiétude au soulagement.','Il se met en colère contre une cliente.','Il s’impatiente de goûter le miel.'],key:0,
    hint:'Compare les gestes de Malik avant et après la découverte du sac.',proof:[1,5],
    explanation:'Malik vérifie ses poches plusieurs fois. Ses épaules se relâchent une fois le sac retrouvé.',
    original:'Il retrouve son sac et détend ses épaules.',voice:'Malik',parts:[['Je','Il'],['retrouve','retrouvent'],['mon sac','son sac'],['et détends','et détend'],['mes épaules.','ses épaules.']],
    rule:'« Je retrouve » se termine par e. Dans « je détends », le s s’ajoute après le d.',
    writing:'Dans ton journal, raconte la scène comme si tu étais Malik. Décris tes gestes avant puis après la découverte.',review:'Ai-je montré le changement de sentiment en distinguant les deux moments ?'},
  {title:'Le silence de la mare',art:'mare',lines:[
    'Au bord de la mare, le piaf prépare une sortie pour les plus jeunes.',
    'À côté du ponton, un panneau explique la vie des grenouilles.',
    'Deux enfants se dirigent vers les roseaux avec un tambourin.',
    'Lina leur montre un nid entre les tiges et porte un doigt à ses lèvres.',
    'Une plume grise flotte à la surface de l’eau.',
    'Lina invite ensuite les musiciens à rejoindre la prairie, loin des oiseaux.',
    'Les premières notes résonnent près du grand chêne.'],
    ask:'Quelle est l’intention la plus probable de Lina ?',answers:['Garder le tambourin pour elle.','Empêcher toute musique pendant la sortie.','Laisser les enfants jouer sans déranger les oiseaux.'],key:2,
    hint:'Cherche deux interventions de Lina, près du nid puis dans la prairie.',proof:[3,5],
    explanation:'Elle demande le silence près du nid puis propose un autre lieu pour la musique.',
    original:'Elle montre le nid puis invite les enfants à la suivre.',voice:'Lina',parts:[['Je','Elle'],['montre','montrent'],['le nid puis','les nid puis'],['invite','invitent'],['les enfants à me suivre.','les enfants à la suivre.']],
    rule:'Dans son récit, Lina dit « je » pour parler d’elle et demande aux enfants de « me suivre ».',
    writing:'Mets-toi à la place de Lina. Explique aux musiciens ce que tu as vu et pourquoi tu proposes de changer de lieu.',review:'Ma proposition tient-elle compte à la fois du nid et des enfants ?'},
  {title:'La tomate de septembre',art:'potager',lines:[
    'Au printemps, Sacha a planté une graine de tomate dans le potager du piaf.',
    'En septembre, un seul fruit rouge se balance au bout de la tige.',
    'Sacha se redresse et annonce à tous les voisins que cette tomate a poussé grâce à ses soins.',
    'Le piaf sort une planche à découper et prépare le repas.',
    'La tomate suffit tout juste à garnir deux tartines.',
    'Avant de manger, Sacha demande une photo de sa récolte pour la montrer à toute sa classe.',
    'Une abeille se pose sur la dernière fleur du plant.'],
    ask:'Pourquoi Sacha veut-il garder une photo ?',answers:['Il est fier de son travail.','Il regrette de ne pas avoir acheté de fruits.','Il veut identifier une abeille.'],key:0,
    hint:'À qui Sacha veut-il faire connaître sa récolte ?',proof:[2,5],
    explanation:'Il parle de ses efforts aux voisins puis veut montrer sa réussite aux autres élèves.',
    original:'Il se redresse et présente sa récolte.',voice:'Sacha',parts:[['Je','Il'],['me redresse','se redresse'],['et présente','et présentent'],['ma récolte.','sa récolte.']],
    rule:'À la première personne, « il se redresse » devient « je me redresse ». Sacha dit « ma récolte ».',
    writing:'Écris la légende de la photo en prenant la voix de Sacha. Explique pourquoi une seule tomate compte autant pour toi.',review:'Ai-je relié ma fierté à mon travail au fil des mois ?'},
  {title:'Une place sur le banc',art:'veterinaire',lines:[
    'Dans la salle d’attente du vétérinaire, le piaf feuillette un magazine.',
    'Un chiot arrive avec sa maîtresse et se cache sous un banc.',
    'Noé vient de terminer une partie avec sa balle qui couine.',
    'En voyant le chiot reculer au moindre bruit, Noé range la balle au fond de son sac.',
    'La vétérinaire appelle un chat gris pour sa visite.',
    'Noé s’assoit à distance et laisse le chiot venir de lui-même, sans tendre la main.',
    'Sur la porte, une affiche annonce les horaires du samedi.'],
    ask:'Pourquoi Noé change-t-il de comportement ?',answers:['Il veut entendre la vétérinaire appeler le chat.','Il veut éviter d’effrayer le chiot.','Il espère quitter la salle plus vite.'],key:1,
    hint:'Cherche un geste qui réduit le bruit et un autre qui laisse de l’espace.',proof:[3,5],
    explanation:'Noé retire la source du bruit et laisse le chiot choisir de s’approcher. Ces gestes respectent sa peur.',
    original:'Il range sa balle et s’assoit à distance.',voice:'Noé',parts:[['Je','Il'],['range','ranges'],['ma balle','sa balle'],['et m’assois','et s’assoit'],['à distance.','a distance.']],
    rule:'On écrit « je range » et « je m’assois ». La préposition « à » prend un accent.',
    writing:'Raconte la scène comme si tu étais Noé. Décris ce que tu observes chez le chiot avant d’expliquer tes deux décisions.',review:'Le lecteur sait-il quel comportement du chiot motive mes choix ?'},
  {title:'Le dessin plié',art:'hopital',lines:[
    'Le piaf rend visite à sa cousine Alix à l’hôpital.',
    'Sur la table, un dessin de la cour d’école est plié en quatre.',
    'Alix dit que les récréations sont bien trop bruyantes et que le calme lui convient.',
    'Pourtant, elle demande au piaf de raconter chaque détail des jeux de ses amis.',
    'Une infirmière apporte un verre d’eau.',
    'Quand le piaf se lève, Alix déplie encore le dessin et caresse du doigt les noms de ses camarades.',
    'Le couloir sent le savon au citron.'],
    ask:'Que peut cacher Alix en disant que le calme lui convient ?',answers:['Elle n’aime plus dessiner.','Elle veut changer de chambre.','Ses camarades lui manquent.'],key:2,
    hint:'Cherche ce qu’elle demande au piaf et ce qu’elle fait du dessin.',proof:[3,5],
    explanation:'Alix veut tout savoir des jeux et s’attarde sur les noms. Elle peut apprécier le calme et ressentir le manque de ses amis.',
    original:'Elle déplie son dessin et pense à ses amis.',voice:'Alix',parts:[['Je','Elle'],['déplie','déplies'],['mon dessin','son dessin'],['et pense','et pensent'],['à mes amis.','à ses amis.']],
    rule:'Les deux verbes ont le même sujet « je ». Alix dit « mon dessin » et « mes amis ».',
    writing:'Prends la voix d’Alix pour écrire à ta classe. Explique comment tu peux aimer le calme et regretter les récréations.',review:'Mon paragraphe permet-il de comprendre les deux sentiments d’Alix ?'}
];

export function evidenceHint(story:Story,selected:number[]){
  const found=story.proof.filter(i=>selected.includes(i)).length;
  if(selected.length!==2)return 'Choisis deux passages différents.';
  if(found===1)return 'Un de ces passages convient. Relis les deux et remplace l’autre.';
  return found===2?'':story.hint;
}
export function writingHint(raw:string){
  const text=raw.trim().normalize('NFC');
  if(!text)return 'Écris un paragraphe de trois phrases au moins.';
  const phrases=text.match(/[^.!?…]+[.!?…]+[»”"]?/gu)?.map(s=>s.trim()).filter(Boolean)??[];
  if(!/[.!?…][»”"]?$/u.test(text))return 'Termine ton paragraphe par un signe de ponctuation.';
  if(phrases.some(s=>!/^([«“"]\s*)?\p{Lu}/u.test(s)))return 'Vérifie la majuscule au début de chaque phrase.';
  if(phrases.length<3)return 'Développe ton paragraphe en trois phrases au moins.';
  return '';
}
export function reviewItems(s:Story){
  return [s.review,'Ai-je gardé le point de vue de '+s.voice+' avec « je » ?','Ai-je relu les verbes et les accords dans chaque phrase ?'];
}
