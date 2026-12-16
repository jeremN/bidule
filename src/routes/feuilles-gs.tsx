import {createFileRoute,Link} from '@tanstack/react-router';
import {Bus,Meadow} from '../components/CountScenes';
import {Pilot} from '../components/Pilot';
import {pen,type Letter} from '../components/upperWords';

export const Route=createFileRoute('/feuilles-gs')({
  head:()=>({meta:[{title:'Bidule · Fiches de grande section'}]}),
  component:Sheets
});

function Heading({title}:{title:string}){
  return <header><svg viewBox="0 0 120 90" aria-hidden="true"><Pilot x={57} y={84} gesture="point"/></svg>
    <div><small>Bidule · Grande section</small><h1>{title}</h1></div></header>;
}
function Sheets(){
  return <main className="gs-print">
    <nav><Link className="engins-link" to="/parents">‹ Parents</Link>
      <button className="engins-link" onClick={()=>window.print()}>Imprimer</button></nav>
    <section>
      <Heading title="Mon cahier cursif"/>
      <p>Choisissez une lettre ensemble. Montrez le geste dans l’air, puis sur la feuille. L’enfant suit le trait gris et essaie à côté, à son rythme.</p>
      {(['e','l','i','u','t','o','a','m'] as Letter[]).map(l=>
        <svg key={l} className="sheet-line" viewBox="0 0 610 88" aria-label={'Lettre '+l} role="img">
          {[3,19.5,36,52.5,69,85.5].map(y=><path key={y} d={'M0 '+y+'h610'} stroke={y===69?'#476595':'#c3d3de'} strokeWidth={y===69?1.4:1}/>)}
          {[0,105,210].map(x=><path key={x} transform={'translate('+x+' 0)'} d={pen[l]} fill="none" stroke={x?'#b0b7bc':'#282443'} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>)}
        </svg>)}
      <p>Pour le i et le t, lève le crayon avant d’ajouter le point ou la barre.</p>
    </section>
    <section>
      <Heading title="Je dessine pour compter"/>
      <p>Utilisez dix cubes ou dix jouets. Lisez chaque histoire à voix haute. L’enfant joue la scène, dessine sa réponse et explique comment il a trouvé.</p>
      <article><Meadow count={4} hidden/><div><h2>Les lapins cachés</h2>
        <p>Il y avait sept lapins. Quatre restent dehors. Dessine un rond pour chaque lapin caché dans le terrier.</p></div></article>
      <div className="draw-space"/>
      <article><Bus count={5}/><div><h2>À l’arrêt de bus</h2>
        <p>Cinq passagers sont dans le bus. Trois montent. Dessine tous les passagers qui sont maintenant dans le bus.</p></div></article>
      <div className="draw-space"/>
      <article><Bus count={8}/><div><h2>Le dernier arrêt</h2>
        <p>Le bus transporte huit passagers. Deux descendent. Combien restent dans le bus ? Dessine-les.</p></div></article>
      <div className="draw-space"/>
      <p>À ton tour, invente un arrêt de bus pour un adulte.</p>
    </section>
  </main>;
}
