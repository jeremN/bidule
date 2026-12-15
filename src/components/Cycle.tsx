import { Link } from '@tanstack/react-router';
import { skills, type Game } from './progress';

const domains: [string,Game[],string,string][]=[
  ['Langage oral et écrit',['objects','episodes','letters'],
    'Les jeux aident à reconnaître des mots et des lettres. L’expression orale demande un échange.',
    'Cache les images de l’histoire et demande « Que fait le piaf ensuite ? » Reprends sa réponse dans une phrase complète.'],
  ['Premiers outils mathématiques',['snack','basket','pattern'],
    'Les petites quantités, les formes et les suites sont bien représentées. Varier la disposition aide à comprendre ce qui reste pareil.',
    'Aligne trois bouchons, puis écarte-les. Demande « Y en a-t-il toujours autant ? » Vérifiez en les déplaçant un par un.'],
  ['Activité physique',['body','echo'],
    'Les gestes à imiter donnent un point de départ. L’équilibre et les déplacements se travaillent en bougeant.',
    'Pose deux coussins au sol. Propose de marcher autour, de passer entre les deux, puis de s’arrêter à ton signal.'],
  ['Activités artistiques',['guided','echo'],
    'Bidule permet de dessiner et de créer des mélodies. Le geste sur papier et le chant restent à explorer ensemble.',
    'Dessinez la maison de mémoire. Chacun choisit une couleur et ajoute un détail à son tour.'],
  ['Temps et espace',['moments','position','sequence'],
    'Les images montrent une succession et des positions. Il reste à décrire des trajets vécus.',
    'Cache un jouet sous une chaise. Laisse ton enfant te guider avec les mots « sous », « à côté » et « devant ».'],
  ['Vivant, objets et matière',['living','water','seasons'],
    'Les scènes permettent de faire des prévisions. Une expérience réelle permet de les vérifier.',
    'Avec un adulte, pose une cuillère et un bouchon dans un fond d’eau. Devinez puis observez ce qui flotte.']
];

export function Cycle() {
  return <section className="settings cycle">
    <h2>Petite section · Six domaines</h2>
    <p>Choisissez un jeu, puis une idée à essayer ensemble loin de l’écran.</p>
    {domains.map(([title,ids,scope,idea])=><details key={title}>
      <summary>{title}</summary>
      <p>{scope}</p>
      <div>{ids.map(id=><Link key={id} to="/mission/$jeu" params={{jeu:id}}>{skills[id][1]}</Link>)}</div>
      <p className="family-idea">{idea}</p>
    </details>)}
    <p>Les rimes peuvent attendre. Pour commencer, tapez dans les mains sur les syllabes d’un prénom. Laissez aussi l’enfant dire ce qu’il ressent et demander de l’aide. Le jeu des émotions peut ouvrir cette discussion.</p>
    <small>Repères pour les familles, sans évaluation individuelle. Sources consultées le 15 décembre 2026.</small>
    <a href="https://www.education.gouv.fr/programmes-et-horaires-l-ecole-maternelle-4193">L’école maternelle · Ministère</a>
    <a href="https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A">Bulletin officiel · Annexes 1 et 2 du cycle 1</a>
  </section>;
}
