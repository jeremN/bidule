import { Pilot } from './Pilot';
import { read } from './progress';

export type Stroke = {ink:string; size:number; points:string};
export type Drawing = {id:string; strokes:Stroke[]};
export function drawings(): Drawing[] {
  try {
    const data = JSON.parse(read('drawings') || '[]');
    return Array.isArray(data) ? data.filter(d=>typeof d?.id === 'string' && Array.isArray(d.strokes)) : [];
  } catch {return [];}
}

export function Marks({strokes}:{strokes:Stroke[]}) {
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    {strokes.map(({ink,size,points},i) => {
      if (ink === 'piaf') {
        const [x,y]=points.split(',').map(Number);
        return <Pilot key={i} x={x} y={y+size} size={size/32}/>;
      }
      return <path key={i} stroke={ink} strokeWidth={size} d={'M'+points+' l0 0'}/>;
    })}
  </g>;
}
