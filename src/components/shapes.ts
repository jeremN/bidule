export const tools=['Pinceau','Rond','Carré','Triangle'] as const;
export type Tool=typeof tools[number];

// Store ordinary strokes so the notebook, SVG download and older readers agree.
export function outline(tool:Tool,center:string,size:number,end=center){
  if(tool==='Pinceau')return center;
  const [x,y]=center.split(',').map(Number);
  const [a,b]=end.split(',').map(Number);
  const distance=Math.hypot(a-x,b-y);
  const radius=distance<18?45+size*2:distance;
  const count=tool==='Rond'?48:tool==='Carré'?4:3;
  const vertices=Array.from({length:count},(_,i)=>{
    const angle=(i*2*Math.PI/count)-(count===4?Math.PI/4:Math.PI/2);
    return Math.round(x+radius*Math.cos(angle))+','+Math.round(y+radius*Math.sin(angle));
  });
  return [...vertices,vertices[0]].join(' ');
}
