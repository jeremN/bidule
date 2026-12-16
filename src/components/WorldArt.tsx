// Each comic page contains four illustrations in reading order.
const pages = import.meta.glob<string>('../art/*.webp', { eager: true, import: 'default' });

export const worlds = [
  {
    to: '/chantier', title: 'Le Chantier',
    text: 'Tout un quartier en construction : la pelleteuse, la grue, la pompe à béton, et toutes les machines qui font la route.',
    page: 0, panel: 0
  },
  {
    to: '/ferme', title: 'La Ferme',
    text: 'Une grande ferme avec ses vaches : le tracteur, la moissonneuse, la faucheuse, la presse, l’enrubanneuse…',
    page: 0, panel: 1
  },
  {
    to: '/espace', title: 'La base spatiale',
    text: 'Assemble une fusée, teste un satellite et fais décoller la navette !',
    page: 0, panel: 2
  },
  {
    to: '/orbite', title: 'En orbite',
    text: 'Déplie le télescope, envoie un signal vers la Terre et rejoins la station spatiale.',
    image: 'orbite'
  },
  {
    to: '/lune-mars', title: 'La Lune et Mars',
    text: 'Pilote le rover, fais pousser des tomates sur Mars et découvre une future base lunaire.',
    image: 'lune-mars'
  },
  {
    to: '/ville', title: 'La Ville',
    text: 'Une ville japonaise : la voiture, le tramway, le métro, les pompiers, le bateau-bus, le Shinkansen…',
    page: 0, panel: 3
  },
  {
    to: '/aeroport', title: "L'Aéroport",
    text: "Les avions qui décollent et atterrissent, la passerelle, les valises, le plein, les repas, le pushback…",
    page: 1, panel: 0
  },
  {
    to: '/militaire', title: 'La Base militaire',
    text: "Le char qui passe partout, le pont qui se déplie, l'amphibie, l'hélicoptère, le drone, l'avion de chasse…",
    page: 1, panel: 1
  },
  {
    to: '/usine', title: "L'Usine",
    text: "La presse, les robots soudeurs, la peinture, la chaîne de montage, le chariot élévateur, le camion porte-voitures…",
    page: 1, panel: 2
  },
  {
    to: '/carriere', title: 'La Carrière',
    text: 'La foreuse, le brise-roche, la grosse pelle, le tombereau géant, le concasseur et le crible qui font du gravier…',
    page: 1, panel: 3
  },
  {
    to: '/recyclage', title: 'Le Recyclage',
    text: "Le camion-poubelle, la grue des colonnes à verre, le centre de tri, l'aimant géant, la presse… et la bouteille redevient une bouteille !",
    page: 2, panel: 0
  },
  {
    to: '/port', title: 'Le Port',
    text: 'Un grand port au bord de la mer : le porte-conteneurs, les remorqueurs, le portique géant, le cavalier, le camion, le train…',
    page: 2, panel: 1
  },
  {
    to: '/foret', title: 'La Forêt',
    text: 'L’abatteuse, le porteur, le grumier, la scierie, la broyeuse… et la planteuse qui replante les arbres.',
    page: 2, panel: 2
  },
  {
    to: '/mer', title: 'Sous la mer',
    text: 'Le sous-marin qui plonge, le robot au bout de son câble, le chalutier, l’éolienne en mer… et une baleine qui passe !',
    page: 2, panel: 3
  },
  {
    to: '/montagne', title: 'La Montagne',
    text: 'La dameuse qui lisse la piste, le télésiège, la télécabine, le canon à neige, la motoneige, l’hélicoptère de secours…',
    page: 3, panel: 0
  },
  {
    to: '/secours', title: 'Les Secours',
    text: 'La caserne, la police et l’hôpital : la grande échelle, le fourgon pompe, les ambulances, la moto, l’hélicoptère Dragon, le bateau…',
    page: 3, panel: 1
  },
  {
    to: '/travaux', title: 'La Route',
    text: 'On refait la rue du village : la raboteuse, la balayeuse, le finisseur tout chaud, les compacteurs, la traceuse… et le signaleur qui fait passer les voitures.',
    page: 3, panel: 2
  },
  {
    to: '/livraison', title: 'Le Colis',
    text: "Suis le cadeau de Léo : le camion au quai, le transpalette, les robots de l'entrepôt, la trieuse, la camionnette, le vélo cargo, le drone et le petit robot livreur…",
    page: 3, panel: 3
  },
  {
    to: '/garage', title: 'Le Garage',
    text: 'La voiture est en panne ! La dépanneuse, le pont élévateur, les pneus, la vidange, la batterie, le lavage et la station-service…',
    page: 4, panel: 0
  },
  {
    to: '/rail', title: 'Le Chemin de fer',
    text: 'Le TGV et sa caténaire, le train de fret, l’aiguillage, le passage à niveau, la bourreuse, la vieille locomotive à vapeur…',
    page: 4, panel: 1
  },
  {
    to: '/fete', title: 'La Fête foraine',
    text: 'La grande roue, le carrousel, les autos tamponneuses, les montagnes russes, les chaises volantes, la barbe à papa…',
    page: 4, panel: 2
  },
  {
    to: '/energie', title: "L'Énergie",
    text: "Le voyage de l'électricité : le barrage, l'éolienne, les panneaux solaires, les pylônes, jusqu'à la lampe de la maison…",
    page: 4, panel: 3
  },
  {
    to: '/eau', title: 'Le circuit de l’eau',
    text: 'Suis l’eau du lac au nuage, ouvre le barrage et fais tourner le moulin.',
    page: 5, panel: 0
  },
  {
    to: '/dinosaures', title: 'Les dinosaures',
    text: 'Nourris un grand dinosaure, découvre un bébé dans son œuf et déterre un fossile.',
    page: 5, panel: 1
  },
  {
    to: '/jouets', title: 'La fabrique de jouets',
    text: 'Monte les roues, peins la voiture, emballe un cadeau et fais rouler le petit train !',
    page: 5, panel: 2
  },
  {
    to: '/boulangerie', title: 'La boulangerie',
    text: 'Fais tourner le moulin, pèse la farine, pétris la pâte et regarde le pain gonfler.',
    page: 5, panel: 3
  },
  {
    to: '/aquarium', title: 'L’aquarium',
    text: 'Nourris les poissons, explore l’épave en sous-marin et regarde la tortue remonter respirer.',
    page: 6, panel: 0
  },
  {
    to: '/musique', title: 'La musique',
    text: 'Écoute le tambour, le piano, le xylophone et les cordes de la harpe.',
    page: 6, panel: 1
  },
  {
    to: '/meteo', title: 'La météo',
    text: 'Fais tomber la pluie, découvre un arc-en-ciel et regarde les flocons.',
    page: 6, panel: 2
  },
  {
    to: '/maison', title: 'La maison',
    text: 'Ouvre le robinet, lave et étends le linge, puis passe l’aspirateur.',
    page: 6, panel: 3
  },
  {
    to: '/potager', title: 'Le potager',
    text: 'Arrose les tomates, suis une abeille, récolte une carotte et regarde le ver de terre creuser.',
    image: 'potager'
  },
  {
    to: '/veterinaire', title: 'Chez le vétérinaire',
    text: 'Écoute le cœur du chiot, pèse le chaton, soigne le lapin et observe les ailes du perroquet.',
    image: 'veterinaire'
  },
  {
    to: '/ecole', title: 'L’école',
    text: 'Accroche ton cartable, compte les boules, dessine à la craie et fais sonner le triangle.',
    image: 'ecole'
  },
  {
    to: '/hopital', title: 'L’hôpital',
    text: 'Accompagne Doudou à l’accueil, écoute son cœur et découvre sa chambre.',
    image: 'hopital'
  },
  {
    to: '/marche', title: 'Le marché',
    text: 'Choisis deux pommes, pèse-les, passe à la caisse et compose un bouquet.',
    image: 'marche'
  },
  {
    to: '/mare', title: 'La mare',
    text: 'Suis le têtard qui devient grenouille et observe les quatre ailes de la libellule.',
    image: 'mare'
  },
  {
    to: '/laiterie', title: 'La laiterie',
    text: 'Suis le lait de la cuve au fourgon, puis découvre comment la crème devient du beurre.',
    image: 'laiterie'
  },
  {
    to: '/gaule', title: 'La Gaule romaine',
    text: 'Façonne une cruche, suis l’eau jusqu’à la fontaine et décore le sol en mosaïque.',
    image: 'gaule'
  },
] as const;

export function WorldArt({ world: w, eager = false }: { world: typeof worlds[number], eager?: boolean }) {
  if ('image' in w) {
    return <span className="art">
      <img src={pages[`../art/${w.image}.webp`]} alt="" loading={eager ? 'eager' : 'lazy'}
        style={{ width: '100%', height: '100%', inset: 0 }} />
    </span>;
  }
  return (
    <span className="art">
      <img src={pages[`../art/page-${w.page}.webp`]} alt="" loading={eager || !w.page ? 'eager' : 'lazy'}
        style={{ left: w.panel % 2 ? '-101%' : '0', top: w.panel >= 2 ? '-101%' : '0' }} />
    </span>
  );
}
