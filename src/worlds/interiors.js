import { grp, box, cylZ, rbox, freeze } from '../kit/geo.js';
import { room, oval, sides, ink, blue, red, cream, wood, gold, green } from '../kit/discovery.js';

export const mint=0x2fbda7,white=0xfffaf0;
export const sticker=paths=>'<g stroke="#252440" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">'+paths+'</g>';
export function interior(g,school){
  const trim=school?wood:mint;
  room(g,school?0xffdda2:0xb8ece7,trim);
  const clock=grp(g,0,4.4,-10.65);
  cylZ(clock,1.63,.32,red,0,0,0);
  cylZ(clock,1.43,.34,white,0,0,0);
  for(let i=0;i<12;i++){
    const tick=grp(clock);tick.rotation.z=i*Math.PI/6;
    box(tick,.11,.21,.08,ink,0,1.21,.19);
  }
  box(clock,.13,1.1,.12,ink,0,.49,.21);
  box(clock,.85,.13,.12,ink,-.38,0,.22);
  cylZ(clock,.15,.17,gold,0,0,.24);
  for(const s of sides){
    const shelf=grp(g,11*s,0,-9);
    rbox(shelf,7,3.8,2,.14,trim,0,1.9,0);
    for(let i=0;i<2;i++){
      const row=grp(shelf,0,1+i*1.78,1);
      box(row,6.6,1.56,.04,ink,0,0,0);
      if(school){
        for(let j=0;j<12;j++){
          const h=1.1+.17*((j+i)%3),x=(j-5.5)*.54;
          rbox(row,.52,h,.63,.055,[gold,blue,mint,red,cream][(j+i)%5],x,h/2-.76,.27);
          box(row,.4,.12,.06,white,x,-.42,.59);
        }
      }else for(let j=-1;j<=1;j++){
        rbox(row,2.1,1.48,.29,.12,white,j*2.18,0,.15);
        rbox(row,.74,.18,.18,.08,blue,j*2.18,.22,.35);
      }
    }
    const pot=grp(shelf,2.3*s,3.8,0);
    rbox(pot,1.38,1.24,1.38,.22,school?mint:gold,0,.62,0);
    for(let j=-2;j<=2;j++) oval(pot,j%2?green:0x168761,j*.39,2.04-j*j*.1,0,.35,1.08,.29).rotation.z=-j*.45;
  }
  for(let j=0;j<7;j++)cylZ(g,.68,.045,school?[red,blue,gold,green][j%4]:white,.45*(-1)**j,.045,j*2.45-6).rotation.x=Math.PI/2;
}
export function cart(g,width,depth){
  const frame=grp(g);
  for(const x of sides)for(const z of sides){
    const wheel=grp(frame,x*(width/2-.6),.42,z*(depth/2-.46));
    cylZ(wheel,.43,.36,ink,0,0,0);
    cylZ(wheel,.24,.39,mint,0,0,0);
    cylZ(wheel,.1,.41,white,0,0,0);
    box(wheel,.29,.64,.27,blue,0,.41,0);
  }
  rbox(frame,width,.35,depth,.16,blue,0,1,0);
  freeze(frame);
}
