import {Glass,Plan,Slope} from './DiscoveryScenes';
import {Bus,Meadow} from './CountScenes';
import {pen} from './upperWords';
import {Hand, TrainArt, WordArt} from './UpperArt';
import { comicCard } from './ComicCard';
import { Face, Sense } from './Discovery';
import { Season } from './Seasons';
import { Child } from './Body';
import { EnglishArt } from './EnglishArt';
import { BeatArt } from './BeatArt';
import { Dish, WashArt } from './RoutineArt';
import type { ReactNode } from 'react';
import { Animal } from './Animal';
import { WildArt } from './WildArt';
import { Pilot } from './Pilot';
import { Bird, Domino, Star } from './LogicArt';
import { Apple, Fir } from './Manipulate';
import { Item } from './ItemArt';
import { ObjectCard, Moment } from './Everyday';
import { StoryPanel } from './StoryPanels';
import { Sock } from './Collections';
import { Table } from './Listen';
import { Stage } from './Discover';
import { Organ } from './Organ';
import { Street } from './Together';
import { Panel } from './Sequence';
import { Cubes } from './Geometry';
import { Scale, Pot, Basin } from './Experiments';
import { Line, Picture, MagnetArt } from './Lab';
import { Jar } from './Daily';
import { paint, puzzles } from './geometry';
import type { Game } from './progress';

function Pair({children}:{children:ReactNode}){
  return <span className="art lesson-pair" aria-hidden="true">{children}</span>;
}
function Scene({children}:{children:ReactNode}){
  return <span className="art lesson-scene" aria-hidden="true">{children}</span>;
}
function Drawing({children}:{children:ReactNode}){
  return <Scene><svg viewBox="0 0 210 140" stroke="#282443" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg></Scene>;
}
function Letters({text}:{text:string}){
  return <Drawing>{Array.from(text,(letter,i)=><g key={i} transform={'translate('+(105+(i-(text.length-1)/2)*62)+' 70) rotate('+(i%2?7:-7)+')'}>
    <rect x="-29" y="-35" width="58" height="70" rx="9" fill={paint[i]}/>
    <text strokeWidth="2" fill="#fffdf3" textAnchor="middle" y="19" fontSize="57" fontWeight="700">{letter}</text>
  </g>)}</Drawing>;
}
function Trail({line}:{line:string}){
  return <Drawing>
    <path d={line} strokeWidth="21"/><path d={line} stroke="#fff9dc" strokeWidth="14"/>
    <path d={line} stroke="#be8e54" strokeDasharray="2 9"/><Pilot x={46} y={104} size={.8}/>
  </Drawing>;
}
function Basket({x,count,color}:{x:number;count:number;color:string}){
  return <g transform={'translate('+x+' 8)'}>
    <path d="M-31 77Q-37 -10 0 5Q37 -10 31 77" stroke="#986044" strokeWidth="7"/>
    {Array.from({length:count},(_,i)=><svg key={i} x={-23+(i-(count-1)/2)*28} y={37-i*6} width="46" height="46"><Apple/></svg>)}
    <path d="M-43 65H43L31 107H-31Z" fill={color}/><path d="M-27 79H27M-22 92H22" stroke="white"/>
  </g>;
}
function Pattern({ids}:{ids:number[]}){
  return <Drawing>{ids.map((n,i)=><g key={i} transform={'translate('+(105+(i-(ids.length-1)/2)*49)+' 70)'} fill={paint[n]}>
    {n===0?<circle r="20"/>:n===1?<path d="M-21 18L0 -21L21 18Z"/>:n===2?<rect x="-19" y="-19" width="38" height="38" rx="4"/>:
      <text fill="#282443" stroke="none" y="16" textAnchor="middle" fontSize="50">?</text>}
  </g>)}</Drawing>;
}

function DrawingPaper(){
  return <svg viewBox="0 0 210 140" aria-hidden="true">
    <rect width="210" height="140" fill="#fffdf3"/>
    {[29,56,83,110].map(y=><path key={y} d={'M0 '+y+'h210'} stroke="#a4c7e9" strokeWidth="2"/>)}
    <path d="M22 0v140" stroke="#fc9689" strokeWidth="3"/>
    <g transform="translate(24 9) scale(1.38)"><path d={pen.l} stroke="#282443" strokeWidth="5" strokeLinecap="round" fill="none"/></g>
    <Pilot x={165} y={109} size={1.1} flip gesture="point"/>
  </svg>;
}

export function lessonArt(id:Game){
  switch(id){
    case 'stainedGlass':return <Scene><svg viewBox="0 0 210 140" aria-hidden="true">
      <rect x="36" y="1" width="138" height="138" rx="8" fill="#282443"/>
      {[2,3,1,0].map((angle,i)=><svg key={i} x={40+65*(i%2)} y={5+65*Math.floor(i/2)} width="65" height="65"><Glass angle={angle}/></svg>)}
    </svg></Scene>;
    case 'parkMap':return <Scene><Plan route={[3,0,1,4,5]}/></Scene>;
    case 'rolling':return <Scene><Slope id={0} k={.42}/></Scene>;
    case 'burrow':return <Scene><Meadow count={4} hidden/></Scene>;
    case 'busStop':return <Scene><Bus count={7}/></Scene>;
    case 'cursive':return <Scene><DrawingPaper/></Scene>;
    case 'joinParts':return <Scene><TrainArt/></Scene>;
    case 'soundHunt':return <Scene><WordArt word="tuba"/></Scene>;
    case 'retell':return <Scene><StoryPanel scene={1} stage={2}/></Scene>;
    case 'scripts':return <Pair><svg viewBox="0 0 96 88"><text x="48" y="69" fill="#282443" fontSize="68" textAnchor="middle">A</text></svg><Hand letter="a"/></Pair>;
    case 'movable':return <Letters text="MOT"/>;
    case 'pulse':return <Pair><BeatArt foot={false}/><BeatArt foot/></Pair>;
    case 'roomWalk':return <Pair><BeatArt foot/><Item id={6}/></Pair>;
    case 'copyMat':return <Pair><Item id={4}/><Sock id={0}/></Pair>;
    case 'setTable':return <Pair><Dish id={0}/><Dish id={2}/></Pair>;
    case 'wash':return <Pair><WashArt id={1}/><WashArt id={2}/></Pair>;
    case 'remember':return <Pair><Item id={6}/><Item id={8}/></Pair>;
    case 'guide':return <Pair><Table place={1}/><Item id={4}/></Pair>;
    case 'syllables':return <Pair><Animal kind="chat" cutout/><Animal kind="mouton" cutout/></Pair>;
    case 'episodes':return <Pair><StoryPanel scene={1} stage={0}/><StoryPanel scene={1} stage={2}/></Pair>;
    case 'letters':return <Letters text="ABC"/>;
    case 'count':return <Drawing>{[0,1,2].map(n=><Pilot key={n} x={45+n*60} y={n===1?73:108} size={.8}/>)}</Drawing>;
    case 'compare':return <Drawing><Basket x={55} count={1} color="#ffac46"/><Basket x={155} count={2} color="#ffac46"/></Drawing>;
    case 'split':return <Drawing><Basket x={55} count={2} color="#ff695d"/><Basket x={155} count={1} color="#4db9ff"/></Drawing>;
    case 'basket':return <Drawing><Basket x={105} count={3} color="#f49c4b"/></Drawing>;
    case 'add':return <Pair><Apple/><strong>+</strong><Apple/></Pair>;
    case 'height':return <Pair><Fir size={0}/><Fir size={2}/></Pair>;
    case 'shapes':return <Pattern ids={[0,1,2]}/>;
    case 'colors':return <Drawing>{paint.slice(0,4).map((fill,i)=><path key={fill} d="M0 -34Q-44 24 0 30Q44 24 0 -34Z" transform={'translate('+(34+47*i)+' '+(i%2?79:59)+')'} fill={fill}/>)}</Drawing>;
    case 'pattern':return <Pattern ids={[0,1,0,3]}/>;
    case 'build':return <Pair><StoryPanel scene={0} stage={1}/><StoryPanel scene={0} stage={2}/></Pair>;
    case 'rows':return <Pair><Animal kind="vache" cutout/><strong>?</strong><Animal kind="cochon" cutout/></Pair>;
    case 'socks':return <Pair><Sock id={0}/><Sock id={0}/></Pair>;
    case 'sort':return <Pair><Animal kind="chien" cutout/><Item id={8}/></Pair>;
    case 'position':return <Scene><Table place={0}/></Scene>;
    case 'trace':return <Trail line="M42 96L175 37"/>;
    case 'arches':return <Trail line="M42 96C42 5 110 5 110 96C110 5 178 5 178 96"/>;
    case 'zigzag':return <Trail line="M42 96L75 35L109 96L144 35L177 96"/>;
    case 'loops':return <Trail line="M42 96C157 143 242 26 117 26C35 26 78 92 126 64"/>;
    case 'guided':return <Pair><Item id={3}/><Panel scene={0} stage={2}/></Pair>;
    case 'babies':return <Pair><Animal kind="canard" cutout/><Animal kind="canard" cutout/></Pair>;
    case 'living':return <Pair><WildArt id="tit"/><Item id={8}/></Pair>;
    case 'sequence':return <Pair><Panel scene={1} stage={0}/><Panel scene={1} stage={2}/></Pair>;
    case 'balance':return <Scene><Scale mass={2} load={2} fruit={1}/></Scene>;
    case 'measure':return <Pair><Item id={7}/><Item id={3}/></Pair>;
    case 'market':return <Pair><Item id={1}/><Item id={2}/></Pair>;
    case 'share':return <Pair><WildArt id="rabbit"/><Item id={2}/></Pair>;
    case 'ordinal':return <Pair><Animal kind="chat" cutout/><Animal kind="cochon" cutout/><Animal kind="chien" cutout/></Pair>;
    case 'days':return <Pair><Moment index={0}/><Moment index={1}/></Pair>;
    case 'nest':return <Scene><StoryPanel scene={2} stage={0}/></Scene>;
    case 'motif':return <Pattern ids={[2,0,1,2]}/>;
    case 'mosaic':return <Scene><Picture scene={0} done={false}/></Scene>;
    case 'mirror':return <Drawing><path d="M105 16V124" strokeDasharray="6 8"/>{[42,74,136,168].map((x,i)=><circle key={x} cx={x} cy={i===0||i===3?49:94} r="19" fill={i===0||i===3?paint[0]:paint[1]}/>)}</Drawing>;
    case 'tangram':return <Scene><svg viewBox={puzzles[1].box}>{puzzles[1].pieces.map((p,i)=><polygon key={i} points={p.map(pt=>pt.join(',')).join(' ')} fill={paint[i]} stroke="#282443" strokeWidth=".16"/>)}</svg></Scene>;
    case 'cubes':return <Scene><Cubes heights={[3,2,2,1]} label=""/></Scene>;
    case 'orders':return <Pair><Animal kind="chien" cutout/><strong>→</strong><Animal kind="vache" cutout/></Pair>;
    case 'riddles':return <Pair><WildArt id="owl"/><strong>?</strong></Pair>;
    case 'firstBeat':return <Pair><WildArt id="butterfly"/><strong>PA</strong></Pair>;
    case 'initial':return <Pair><strong>M</strong><Animal kind="mouton" cutout/></Pair>;
    case 'phrase':return <Pair><Bird/><Apple/></Pair>;
    case 'melody':return <Scene><Line notes={[0,1,2]} lit={2}/></Scene>;
    case 'petCount':return <Pair><strong>2</strong><Animal kind="chien" cutout/><Animal kind="chien" cutout/></Pair>;
    case 'cases':return <Letters text="Aa"/>;
    case 'capitals':return <Pair><strong>A</strong><Item id={3}/></Pair>;
    case 'organs':return <Pair><Organ kind={0}/><Organ kind={1}/></Pair>;
    case 'digestion':return <Pair><Apple/><Organ kind={3}/></Pair>;
    case 'teeth':return <Pair><ObjectCard index={0}/><Drawing><path d="M48 54C36 5 90 18 105 27C120 18 174 5 162 54L139 118Q122 138 114 87Q105 67 96 87Q88 138 71 118Z" fill="white"/></Drawing></Pair>;
    case 'foods':return <Pair><Item id={0}/><Item id={1}/><Item id={2}/></Pair>;
    case 'butterfly':return <Pair><Stage index={1}/><Stage index={3}/></Pair>;
    case 'habitats':return <Pair><WildArt id="rabbit"/><WildArt id="burrow"/></Pair>;
    case 'animalGroups':return <Pair><WildArt id="fox"/><WildArt id="tit"/></Pair>;
    case 'foodChain':return <Pair><WildArt id="seed"/><WildArt id="mouse"/><WildArt id="owl"/></Pair>;
    case 'magnet':return <Drawing><g transform="translate(-55 6)"><MagnetArt tested/></g></Drawing>;
    case 'crossing':return <Scene><Street index={2}/></Scene>;
    case 'mix':return <Scene><Jar index={1} phase={2}/></Scene>;
    case 'beans':return <Pair><Pot step={0} second={false} after/><Pot step={0} second after/></Pair>;
    case 'changes':return <Scene><Basin state="ice"/></Scene>;
    case 'beats':return <Pair><Animal kind="mouton" cutout/><strong>● ●</strong></Pair>;
    case 'week':return <Drawing><rect x="17" y="22" width="176" height="96" rx="14" fill="#fffaf0"/>
      <path d="M17 56V36Q17 22 31 22H179Q193 22 193 36V56Z" fill="#ff685b"/>
      {[0,1,2,3,4,5,6].map(i=><circle key={i} cx={36+i*23} cy="86" r="9" strokeWidth="2" fill={paint[i]}/>)}
      <path d="M51 12V34M159 12V34" strokeWidth="9"/></Drawing>;
    case 'train':return <Drawing>{[0,1,2].map(i=><g key={i} transform={'translate('+(9+i*65)+' 30)'}>
      <rect x="0" y="16" width="60" height="55" rx="7" fill={paint[i]}/><path d="M11 27H49V47H11Z" fill="#fffbec"/>
      <circle cx="13" cy="73" r="9" fill="#687c9d"/><circle cx="47" cy="73" r="9" fill="#687c9d"/>
    </g>)}<path d="M6 114H204"/></Drawing>;
    case 'maze':return <span className="art pets"><Bird/><Star/></span>;
    case 'dominoes':return <span className="art pets senses"><Domino tile={[1,3]}/><Domino tile={[3,5]}/></span>;
    case 'sudoku':return <span className="art pets"><Animal kind="cochon"/><Animal kind="canard"/></span>;
    case 'foodWords':case 'actionWords':case 'feelingWords':case 'clothesWords':return <span className="art pets"><EnglishArt game={id} index={id==='feelingWords'?2:0}/><EnglishArt game={id} index={id==='actionWords'?5:1}/></span> ;
    case 'rhymes':return <span className="art pets"><Animal kind="mouton"/><Animal kind="canard"/></span> ;
    case 'seasons':return <span className="art pets"><Season index={0}/><Season index={2}/></span> ;
    case 'body':return <span className="art pets body-art"><Child/></span> ;
    case 'objects':return <span className="art pets senses"><ObjectCard index={2}/><ObjectCard index={5}/></span> ;
    case 'moments':return <span className="art pets"><Moment index={0}/><Moment index={2}/></span> ;
    case 'friends':return <span className="art pets"><Face mood={3}/><Face mood={0}/></span> ;
    case 'emotions':return <span className="art pets"><Face mood={0}/><Face mood={1}/></span> ;
    case 'senses':return <span className="art pets senses"><Sense index={0}/><Sense index={1}/></span> ;
    case 'animals':return <span className="art pets"><Animal kind="chat"/><Animal kind="chien"/></span> ;
    default:return comicCard(id);
  }
}
