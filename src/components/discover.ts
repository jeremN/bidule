export const stages=[
  ['L’œuf','Une femelle papillon pond un œuf sur une feuille.'],
  ['La chenille','Une chenille sort de l’œuf. Elle mange des feuilles et grandit.'],
  ['La chrysalide','La chenille se transforme en chrysalide. À l’intérieur, le papillon se forme.'],
  ['Le papillon','Le papillon sort de la chrysalide. Il déplie ses ailes avant de s’envoler.']
];

export function peaks(step:number,hard:boolean){
  const vertices=[[175,55,175],[175,65,175,65,175],[65,175,65,175,65]][step];
  if(hard)vertices.splice(1,0,105,vertices[0]);
  return vertices;
}

export function zigzag(heights:number[],t:number){
  const position=t*(heights.length-1);
  const i=Math.min(Math.floor(position),heights.length-2);
  return heights[i]+(heights[i+1]-heights[i])*(position-i);
}

export const letterNames=['a','bé','cé','dé','e','effe','gé','ache','i','ji','ka','elle','aime','enne','o','pé','ku','erre','esse','té','u','vé','double vé','iks','i grec','zède'];

export function caseChoices(order:string[],hard:boolean){
  const pool=hard?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'CIJKOPSTUVWXZ';
  const letters=order.filter(c=>pool.includes(c));
  return letters.slice(0,hard?5:3).map((target,i)=>{
    const others=letters.filter(c=>c!==target);
    return {target,choices:[target,...others.slice(i,i+(hard?3:1))].map(c=>c.toLowerCase())};
  });
}
