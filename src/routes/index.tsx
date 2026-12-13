import { Flight } from '../components/Pilot';
import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Home
});

// Each comic page contains four illustrations in reading order.
const pages = import.meta.glob<string>('../art/*.webp', { eager: true, import: 'default' });

const worlds = [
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
    to: '/espace', title: "L'Espace",
    text: 'Une base spatiale : la fusée, la navette, le bus des astronautes, la station, la capsule, le rover…',
    page: 0, panel: 2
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
] as const;

function Home() {
  return (
    <main className="hub">
      <header>
        <h1><Flight /><span>Bi</span>dule</h1>
        <p className="lead">Choisis un monde et fais marcher les machines en 3D !</p>
      </header>
      <section className="worlds" aria-label="Les mondes">
        {worlds.map((w) => (
          <Link key={w.to} to={w.to} className="world">
            <span className="art">
              <img src={pages[`../art/page-${w.page}.webp`]} alt="" loading={w.page ? 'lazy' : 'eager'}
                style={{ left: w.panel % 2 ? '-101%' : '0', top: w.panel >= 2 ? '-101%' : '0' }} />
            </span>
            <div className="world-title"><h2>{w.title}</h2><b aria-hidden="true"></b></div>
            <p>{w.text}</p>
          </Link>
        ))}
      </section>
      <footer>
        Fait à la maison. Code sur <a href="https://github.com/jeremN/bidule">GitHub</a>.
      </footer>
    </main>
  );
}
