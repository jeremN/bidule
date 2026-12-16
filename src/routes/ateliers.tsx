import { FireflyCover } from '../components/FireflyArt';
import { CodeGarden } from '../components/CodeGarden';
import { gardens,initial } from '../components/piafCode';
import { RoadScene } from '../components/RoadScene';
import { demo } from '../components/roadKit';
import { BlockScene } from '../components/BlockScene';
import { castle } from '../components/buildingKit';
import { createFileRoute, Link } from '@tanstack/react-router';
import { say } from '../components/Activity';
import { Pilot } from '../components/Pilot';
import { paint } from '../components/tunes';

export const Route=createFileRoute('/ateliers')({
  head:()=>({meta:[{title:'Bidule · Mes ateliers'}]}),
  component:Workshops
});

function Workshops(){
  return <main className="hub activity atlas">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link className="engins-link" to="/carnet">Mon carnet</Link></nav>
    <h1>Mes ateliers</h1>
    <nav className="atlas-books" aria-label="Ateliers">
      <Link className="world" to="/creer" onClick={()=>say('Je dessine')}>
        <div className="atlas-cover" aria-hidden="true">
          <svg viewBox="0 0 320 205" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
            <path d="M0 164Q160 146 320 164V210H0" fill="#ffbe72"/>
            <g transform="rotate(-6 120 95)">
              <rect x="22" y="23" width="184" height="139" rx="8" fill="#fffdf3"/>
              <circle cx="60" cy="58" r="20" fill="#ffda38"/>
              <path d="M77 138V89H151V138Z" fill="#ffae64"/>
              <path d="M64 91L114 48L164 91Z" fill="#ff574e"/>
              <path d="M91 138V106H112V138M124 104H141V121H124Z" fill="#74dfff"/>
              <path d="M32 137H192" stroke="#2eb577" strokeWidth="7"/>
            </g>
            <Pilot x={251} y={177} size={1.47} flip gesture="point"/>
            <path d="M155 145L161 117L211 55L229 70L179 131Z" fill="#ffda38"/>
            <path d="M155 145L161 117L179 131Z" fill="#ffdcaa"/><path d="M155 145L158 133L165 139Z"/>
            {paint.slice(0,5).map((color,i)=><ellipse key={i} cx={36+i*32} cy={185} rx={13} ry={8} fill={color}/>)}
          </svg>
        </div>
        <div className="world-title"><h2>Je dessine</h2><b aria-hidden="true"/></div>
        <p>Un pinceau, des formes et un piaf !</p>
      </Link>
      <Link className="world" to="/composer" onClick={()=>say('Je compose')}>
        <div className="atlas-cover" aria-hidden="true">
          <svg viewBox="0 0 320 205" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
            <rect width="320" height="205" fill="#ffcfca" stroke="none"/>
            <Pilot x={168} y={121} size={1.34} outfit="music" gesture="cheer"/>
            {[44,260].map(x=><g key={x} transform={'translate('+x+' 78) rotate(-12)'} fill="#8856d1">
              <path d="M0 0V-38H32V-6H28V-28H4V0Z"/><ellipse rx="10" ry="7" cx="-5"/><ellipse rx="10" ry="7" cx="23" cy="-6"/>
            </g>)}
            <rect x="20" y="123" width="280" height="45" rx="9" fill="#c47650"/>
            {paint.map((color,i)=><g key={color} transform={'translate('+(25+i*34)+' '+(98+i*3)+')'}>
              <rect width="30" height={94-i*6} rx="8" fill={color}/><circle cx="15" cy="13" r="2"/>
            </g>)}
          </svg>
        </div>
        <div className="world-title"><h2>Je compose</h2><b aria-hidden="true"/></div>
        <p>Joue ton air à trois vitesses.</p>
      </Link>
      <Link className="world" to="/construire" onClick={()=>say('Je construis')}>
        <div className="atlas-cover" aria-hidden="true">
          <svg viewBox="0 0 320 205">
            <rect width="320" height="205" fill="#abe0ff"/>
            <path d="M0 130Q180 56 320 120V205H0" fill="#8fda75"/>
            <svg x="83" y="-34" width="237" height="237"><BlockScene board={castle}/></svg>
            <Pilot x={61} y={172} size={1.3} gesture="point"/>
          </svg>
        </div>
        <div className="world-title"><h2>Je construis</h2><b aria-hidden="true"/></div>
        <p>Empile les pièces et tourne ton château.</p>
      </Link>
      <Link className="world" to="/circuits" onClick={()=>say('Mon circuit')}>
        <div className="atlas-cover" aria-hidden="true">
          <svg viewBox="0 0 320 205">
            <rect width="320" height="205" fill="#abe0ff"/>
            <path d="M0 92Q160 18 320 99V205H0" fill="#8fda75"/>
            <svg x="108" y="5" width="195" height="195"><RoadScene road={{path:demo,vehicle:0}}/></svg>
            <Pilot x={57} y={160} size={1.22} gesture="cheer"/>
          </svg>
        </div>
        <div className="world-title"><h2>Mon circuit</h2><b aria-hidden="true"/></div>
        <p>Trace la route et fais rouler ton véhicule.</p>
      </Link>
      <Link className="world" to="/programmer" onClick={()=>say('Je programme')}>
        <div className="atlas-cover" aria-hidden="true">
          <svg viewBox="0 0 320 205">
            <rect width="320" height="205" fill="#ffdd94"/>
            <svg x="35" y="0" width="250" height="150"><CodeGarden garden={gardens[1]} state={initial(gardens[1])} done={false}/></svg>
            {[0,1,2,3].map(i=><g key={i} transform={'translate('+(85+i*50)+' 177)'}>
              <rect x="-21" y="-21" width="42" height="42" rx="8" fill={i<2?'#7ed5ff':'#ff8681'} stroke="#282443" strokeWidth="3"/>
              <path d="M-12 0H12M3-9L12 0L3 9" transform={i<2?'':'rotate(-90)'} stroke="#282443" strokeWidth="5" strokeLinecap="round" fill="none"/>
            </g>)}
          </svg>
        </div>
        <div className="world-title"><h2>Je programme</h2><b aria-hidden="true"/></div>
        <p>Guide le piaf jusqu’au panier de cerises.</p>
      </Link>
      <Link className="world" to="/lucioles" onClick={()=>say('Les lucioles')}>
        <div className="atlas-cover" aria-hidden="true"><FireflyCover/></div>
        <div className="world-title"><h2>Les lucioles</h2><b aria-hidden="true"/></div>
        <p>Observe les indices et retiens les cachettes.</p>
      </Link>
    </nav>
    <Link className="engins-link" to="/mission/$jeu" params={{jeu:'guided'}}>Dessin guidé →</Link>
  </main>;
}
