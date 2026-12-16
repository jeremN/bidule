import type { Tale } from './tales';
import type { worlds } from './WorldArt';
import { albums, type Album } from './albums';
import { read } from './progress';

type Scene = typeof worlds[number]['to'];
type Page = readonly [Scene, string, string];
type Path = readonly [string, Page, Page, Page];
export type Story = {
  id: string;
  title: string;
  start: Page;
  fork: Page;
  paths: readonly [Path, Path];
};

export const stories: Story[] = [
  {
    id:'toc-toc', title:'Toc, toc, toc !',
    start:['/ferme','Toc, toc, toc ! Quelqu’un frappe à la porte de la grange.','Le piaf ouvre son bec pour dire bonjour. Personne !'],
    fork:['/foret','Toc, toc, toc ! Cette fois, le bruit vient de derrière les arbres.','Le piaf tend l’oreille. On écoute près de l’eau ou près des rails ?'],
    paths:[
      ['Près de l’eau',
        ['/eau','Le piaf suit la rivière en bateau. Toc, toc, toc !','Une grande roue en bois tourne dans l’eau. Est-ce elle qui frappe ?'],
        ['/port','La roue s’arrête. Le bruit continue !','Sur le quai, une caisse remue. Le piaf soulève le couvercle…'],
        ['/dinosaures','Crac ! Un bébé dinosaure sort de son œuf.','Il donne trois petits coups de nez au piaf. Toc, toc, toc !']],
      ['Près des rails',
        ['/rail','Tchou, tchou ! Le train entre en gare.','Toc, toc, toc ! Un petit colis sautille dans le dernier wagon.'],
        ['/livraison','Le piaf apporte le colis à la fabrique de jouets.','Le carton gigote si fort que le ruban se défait tout seul !'],
        ['/jouets','Hop ! Un marteau à ressort bondit de la boîte.','Toc, toc, toc ! Le piaf lui répond en tapant trois fois du bec.']]
    ]
  },
  {
    id:'lune',title:'Un goûter pour la Lune',
    start:['/boulangerie','Le piaf sort du four un pain tout rond.','« On dirait la pleine lune ! Et si je lui apportais son goûter ? »'],
    fork:['/espace','Le voilà parti dans sa fusée, le pain sous l’aile.','Mais où se cache la Lune ? On la cherche avec le télescope ou avec le petit robot ?'],
    paths:[
      ['Le télescope',
        ['/orbite','Dans le télescope, le piaf voit un tout petit croissant.','« Oh ! Quelqu’un a déjà grignoté la Lune ? »'],
        ['/lune-mars','De près, la Lune est bien ronde !','Le Soleil éclaire un côté. Depuis la Terre, on ne voit qu’un morceau éclairé.'],
        ['/maison','De retour chez lui, le piaf coupe son pain en croissants.','« Celui-là, c’est pour toi ! » Et il en garde un tout petit pour lui.']],
      ['Le petit robot',
        ['/lune-mars','Sur la Lune, un petit robot roule de bosse en bosse.','« Bip, bip ! » Ses roues dessinent deux longs traits dans la poussière.'],
        ['/orbite','Le piaf remonte dans la station. Son pain flotte près du hublot !','Il l’attrape juste avant qu’il ne chatouille le nez du capitaine.'],
        ['/boulangerie','À la boulangerie, le piaf invente un nouveau pain.','Il y trace deux chemins de roues. Voilà le pain du petit robot !']]
    ]
  },
  {
    id:'fanfare',title:'La drôle de fanfare',
    start:['/musique','Boum, boum, boum ! Le piaf joue du tambour.','« Pour la fête de ce soir, il me manque un son tout doux. »'],
    fork:['/meteo','Les gouttes font ploc sur son parapluie. Les feuilles font chhh dans le vent.','Quel son emporte-t-on à la fête ?'],
    paths:[
      ['Ploc, ploc',
        ['/aquarium','À l’aquarium, une bulle monte, monte, monte…','Ploc ! Le piaf gonfle ses joues comme un poisson.'],
        ['/mer','Sous la mer, les poissons soufflent mille bulles.','Le piaf essaie avec son bec. Un tout petit ploc lui échappe.'],
        ['/fete','Boum, ploc ! Boum, ploc ! Le manège se met à tourner.','Les enfants font des bulles de savon. Ploc ! Une bulle éclate sur le bec du piaf.']],
      ['Chhh, chhh',
        ['/foret','Dans les arbres, le piaf entend les feuilles se frotter.','Chhh, chhh… Il essaie à son tour en frottant ses ailes.'],
        ['/energie','Près de la grande éolienne, le vent souffle plus fort.','Le piaf ferme les yeux et écoute. Chhh… puis silence !'],
        ['/fete','Boum, chhh ! Boum, chhh ! Le manège se met à tourner.','Quand le piaf lève une aile, tout le monde se tait. Même le vent !']]
    ]
  }
];

export type Book = Album | Story | Tale;
export const books:Book[]=[...stories,...albums];
export const lengthOf=(book:Book)=>'pages' in book?book.pages.length:5;
export function bookmark(story: Book) {
  const saved = read('page.' + story.id);
  if (!saved || !/^[0-9]:[01]$/.test(saved) || Number(saved[0])>=lengthOf(story)-1 || ('pages' in story && saved[2]!=='0')) return {page:0,branch:0};
  return {page:Number(saved[0]),branch:Number(saved[2])};
}
