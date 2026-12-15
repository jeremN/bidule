export type Polygon=[number,number][];
export const names=['grand triangle','grand triangle','triangle moyen','petit triangle','petit triangle','carré','parallélogramme'];
export const paint=['#ff765d','#55bcff','#88dc7a','#ffcf4c','#bc98ff','#57d8c6','#ff98b1'];
// The five remaining pieces form a right triangle. Rotate it to form the roof.
const half:Polygon[]=[
  [[2,4],[4,2],[4,4]],[[2,2],[3,1],[3,3]],[[0,4],[1,3],[2,4]],
  [[1,3],[2,2],[3,3],[2,4]],[[3,1],[4,0],[4,2],[3,3]]
];
export const puzzles:{name:string;box:string;pieces:Polygon[];missing:number[]}[]=[
  {name:'le carré',box:'-.7 -.3 7 6.3',missing:[5,0,3],pieces:[
    [[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],...half
  ].map(p=>p.map(([x,y])=>[Math.SQRT2*x,Math.SQRT2*y]))},
  {name:'la maison',box:'-1 -.4 10 8.8',missing:[2,6,1],pieces:[
    [[2,4],[6,4],[6,8]],[[2,4],[2,8],[6,8]],
    ...half.map(p=>p.map(([x,y]):[number,number]=>[4+x-y,8-x-y]))
  ]},
  {name:'le voilier',box:'-.4 -1 10.8 8',missing:[0,5,4],pieces:[
    [[.8,4],[4.8,0],[4.8,4]],[[5.2,0],[9.2,4],[5.2,4]],
    [[6,4],[10,4],[8,6]],[[0,4],[2,4],[2,6]],[[4,4],[4,6],[6,6]],
    [[2,4],[4,4],[4,6],[2,6]],[[4,4],[6,4],[8,6],[6,6]]
  ]}
];
export function centerPiece(p:Polygon){
  const xs=p.map(([x])=>x),ys=p.map(([,y])=>y);
  return [-(Math.min(...xs)+Math.max(...xs))/2,-(Math.min(...ys)+Math.max(...ys))/2];
}
export const mirrors=[
  [[0,3,4],[1,2,5],[0,1,3,4]],
  [[0,4,5,8,10],[2,3,7,9,10],[0,1,4,5,6,8,10]]
];
export function reflect(index:number,width:number){
  return Math.floor(index/width)*width+width-1-index%width;
}
// Back, left, right, front. Each model keeps the back stack visible.
export const towers=[
  [[1,1,0,0],[1,1,1,1],[2,1,1,0]],
  [[2,1,2,1],[3,2,1,1],[3,2,2,2]]
];
export const positions=['derrière','à gauche','à droite','devant'];

export function tangramOrder(step:number,hard:boolean){
  return hard?[5,0,3,6,2,1,4].slice(0,5+step):puzzles[step].missing;
}
