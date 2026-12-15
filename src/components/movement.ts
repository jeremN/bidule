export const beats = [
  [[0,0],[0,1],[1,0]],
  [[0,0,1,1],[1,0,1,0],[0,1,1,0]]
];

export const markers = ['le livre','la peluche','la chaussette'];

export function walk(order:number[],round:number,hard:boolean){
  return Array.from({length:hard?3:2},(_,i)=>order[(i+(hard?1:2)*round)%3]);
}

// Coordinates are percentages of a mat seen from above.
export const arrangements = [
  [
    {points:[[25,50],[75,50]],hint:'Le livre et la chaussette sont côte à côte.'},
    {points:[[50,25],[50,75]],hint:'La chaussette est plus près de toi que le livre.'},
    {points:[[75,50],[25,50]],hint:'La chaussette est à gauche du livre.'}
  ],
  [
    {points:[[50,50],[20,50],[80,50]],hint:'Le livre est entre la chaussette et la cuillère.'},
    {points:[[50,26],[28,74],[72,74]],hint:'Le livre est au fond. La chaussette et la cuillère sont devant.'},
    {points:[[25,50],[75,26],[75,74]],hint:'Le livre est à gauche. À droite, la cuillère est devant la chaussette.'}
  ]
];
