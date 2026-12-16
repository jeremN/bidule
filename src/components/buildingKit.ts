export const colors=['#ff6357','#ffcf38','#61d98a','#4abfff','#aa83fa','#fff4d7'];
export const names=['Rouge','Jaune','Vert','Bleu','Violet','Crème'];
export const shapes=['Cube','Fenêtres','Tour ronde','Toit','Toit tourné'];
export type Board=number[][];
export type Model={id:string;board:Board};
export const emptyBoard=():Board=>Array.from({length:16},()=>[]);

// A piece packs its shape and colour. Roof ridges have two perpendicular directions.
export function validBoard(b:unknown):b is Board{
  return Array.isArray(b)&&b.length===16&&b.every(stack=>Array.isArray(stack)&&stack.length<=4&&
    stack.every((piece,i)=>Number.isInteger(piece)&&piece>=0&&piece<30&&(piece<18||i===stack.length-1)));
}
export function validModels(data:unknown):data is Model[]{
  return Array.isArray(data)&&data.every(m=>typeof m?.id==='string'&&/^blocks-\d+$/.test(m.id)&&validBoard(m.board))
    &&new Set(data.map(m=>m.id)).size===data.length;
}
export function models(raw:string|null):Model[]{
  try{const data=JSON.parse(raw||'[]');if(validModels(data))return data;}catch{/* damaged storage */}
  return [];
}
export function edit(board:Board,cell:number,piece:number|null){
  const stack=board[cell];
  if(piece===null&&!stack.length)return 'Cette case est vide.';
  if(piece!==null){
    if((stack.at(-1)??0)>=18)return 'Retire le toit pour continuer à construire ici.';
    if(stack.length===4)return 'Ta tour a quatre étages ! Essaie une autre case.';
  }
  return board.map((s,i)=>i!==cell?s:piece===null?s.slice(0,-1):[...s,piece]);
}
export function cellAt(slot:number,turn:number){
  let x=slot%4,y=Math.floor(slot/4);
  for(let i=0;i<turn;i++)[x,y]=[y,3-x];
  return x+4*y;
}
export function turned(piece:number,turn:number){
  if(piece<18||turn%2===0)return piece;
  return piece<24?piece+6:piece-6;
}
export const castle:Board=[
  [3,7,18],[1,11],[1,11],[3,7,24],
  [1,11],[],[],[1,11],
  [1],[],[],[1],
  [14,15,16],[5],[],[14,15,16]
];
