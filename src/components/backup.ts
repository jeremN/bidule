import {validShow} from "./cm2Project.ts";
import {validStrip} from './ce1Discovery.ts';
import { validLights } from './fireflies.ts';
import { validCode } from './piafCode.ts';
import { validRoad, validCircuits } from './roadKit.ts';
import { validBoard, validModels } from './buildingKit.ts';
// The file contains relative keys only. Never accept a profile selector from a file.
export type Entries=Record<string,string>;
export const sizeLimit=16*1024*1024;
type Archive={format:'bidule';version:1;date:number;entries:Entries};
const numeric=/^\d{1,15}$/;
const list=(s:string)=>{const a=JSON.parse(s);if(!Array.isArray(a))throw Error();return a;};
function strokes(data:unknown){
  return Array.isArray(data)&&data.every(s=>s && typeof s.ink==='string' && /^(piaf|#[a-fA-F0-9]{6})$/.test(s.ink)
    && Number.isInteger(s.size)&&s.size>0&&s.size<=64&&typeof s.points==='string'
    && (s.ink!=='piaf'||!s.points.includes(' '))&&s.points.split(' ').every((p:string)=>/^-?\d{1,7},-?\d{1,7}$/.test(p)));
}

function valid(key:string,v:string,games:readonly string[]){
  if(typeof v!=='string')return false;
  if(key==="cm2.show")return validShow(v);
  if(games.includes(key.replace(/^(series|review)\./,'')))return numeric.test(v);
  if(/^visit\.\/[a-z0-9-]+$/.test(key))return numeric.test(v);
  if(/^page\.[a-z0-9-]+$/.test(key))return /^[0-3]:[01]$/.test(v);
  if(/^story\.[a-z0-9-]+$/.test(key))return v==='1';
  if(/^cp\.world\.[0-5]$/.test(key))return /^[0-4]$/.test(v);
  if(/^cp\.math\.[0-3]$/.test(key))return /^[0-5]$/.test(v);
  if(/^ce[12]\.world\.[0-4]$/.test(key))return /^[0-4]$/.test(v);
  if(/^(cm[12]\.culture|cm[12]\.sciences)\.[0-3]$/.test(key))return /^[0-4]$/.test(v);
  if(/^ce1\.strip\.[0-3]$/.test(key))return validStrip(Number(key.at(-1)),v);
  if(/^(ce[12]|cm[12])\.math\.[0-3]$/.test(key))return /^[0-6]$/.test(v);
  if(/^(ce[12]|cm[12])\.fr\.[0-5]$/.test(key))return /^[0-5]$/.test(v);
  if(/^cp\.fr\.[0-5]$/.test(key))return /^[0-5]$/.test(v);
  if(/^lights\.[2-4]$/.test(key))return validLights(JSON.parse(v),Number(key.at(-1)));
  if(/^garden\.[1-6]$/.test(key))return validCode(JSON.parse(v));
  if(/^track\.(new|road-\d+)$/.test(key))return v==='null'||validRoad(JSON.parse(v));
  if(/^bricks\.(new|blocks-\d+)$/.test(key))return v==='null'||validBoard(JSON.parse(v));
  if(/^draft\.(new|art-\d+)$/.test(key))return v==='null'||strokes(JSON.parse(v));
  if(/^lab\.[a-zA-Z]+\.done$/.test(key))return v==='yes';
  if(/^lab\.[a-zA-Z]+$/.test(key)){
    const t=JSON.parse(v);
    return typeof t?.second==='boolean'&&typeof t.observed==='boolean'&&
      (t.guess===0||t.guess===1||(!t.observed&&t.guess===null));
  }
  switch(key){
    case 'circuits':return validCircuits(JSON.parse(v));
    case 'builds':return validModels(JSON.parse(v));
    case 'grade':return ['auto','apprendre','moyenne','grande'].includes(v);
    case 'interests':return v===''||(/^[0-5](,[0-5]){0,5}$/.test(v)&&new Set(v.split(',')).size===v.split(',').length);
    case 'firstName':return v.length<=32;
    case 'voice':case 'tags':return ['on','off'].includes(v);
    case 'level':return ['auto','easy','plus'].includes(v);
    case 'pairs':return ['auto','2','3'].includes(v);
    case 'music-settings':return /^[012]{2}$/.test(v);
    case 'music-draft':return /^[0-7]{0,24}$/.test(v);
    case 'tales':return v===''||v.split(',').every(t=>/^t[0-2]{4}$/.test(t));
    case 'rolls':return list(v).every((e,i)=>i<4&&e?.id===i&&typeof e.guess==='boolean');
    case 'tunes':return list(v).every(t=>typeof t?.id==='string'&&/^air-\d+$/.test(t.id)
      &&[t.tempo,t.instrument].every(n=>n===undefined||[0,1,2].includes(n))
      &&Array.isArray(t.keys)&&t.keys.length<=24&&t.keys.every((k:number)=>Number.isInteger(k)&&k>=0&&k<8));
    case 'drawings':return list(v).every(d=>typeof d?.id==='string'&&/^art-\d+$/.test(d.id)&&strokes(d.strokes));
    default:return false;
  }
}

export function parseBackup(text:string,games:readonly string[]):Archive{
  if(text.length>sizeLimit)throw Error();
  const data=JSON.parse(text);
  if(data?.format!=='bidule'||data.version!==1||!Number.isSafeInteger(data.date)||data.date<=0||
    data.date>8640000000000000||!data.entries||typeof data.entries!=='object'||Array.isArray(data.entries))throw Error();
  for(const [key,value] of Object.entries(data.entries)){
    if(typeof value!=='string'||!valid(key,value,games))throw Error();
  }
  return data;
}

export function encodeBackup(entries:Entries,games:readonly string[]){
  const text=JSON.stringify({format:'bidule',version:1,date:Date.now(),entries});
  parseBackup(text,games);
  if(new TextEncoder().encode(text).length>sizeLimit)throw Error();
  return text;
}

export function totals(entries:Entries,games:readonly string[]){
  return [
    ['Parties',games.reduce((n,id)=>n+Number(entries[id]||0),0)],
    ['Mondes',Object.keys(entries).filter(k=>k.startsWith('visit.')).length],
    ...(entries.circuits?[['Circuits',list(entries.circuits).length] as const]:[]),
    ...(entries.builds?[['Constructions',list(entries.builds).length] as const]:[]),
    ['Dessins',list(entries.drawings||'[]').length],
    ['Mélodies',list(entries.tunes||'[]').length],
    ['Histoires inventées',entries.tales?.split(',').filter(Boolean).length||0]
  ] as const;
}
