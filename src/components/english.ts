export const vocabulary={
  clothesWords:[
    ['hat','Le bonnet'],['T-shirt','Le tee-shirt'],['socks','Les chaussettes'],
    ['trousers','Le pantalon'],['boots','Les bottes'],['scarf','L’écharpe']
  ],
  foodWords:[
    ['apple','La pomme'],['pear','La poire'],['grapes','Le raisin'],
    ['carrot','La carotte'],['radish','Le radis'],['broccoli','Le brocoli'],
    ['bread','Le pain'],['pasta','Les pâtes'],['rice','Le riz']
  ],
  actionWords:[
    ['eating','Je mange.'],['drinking','Je bois.'],['sleeping','Je dors.'],
    ['singing','Je chante.'],['reading','Je lis.'],['swimming','Je nage.']
  ],
  feelingWords:[
    ['happy','Je suis content.'],['sad','Je suis triste.'],
    ['angry','Je suis en colère.'],['scared','J’ai peur.']
  ]
} as const;
export type Theme=keyof typeof vocabulary;
export function isTheme(id:string):id is Theme{
  return Object.hasOwn(vocabulary,id);
}
export function englishCard(game:Theme,index:number){
  const [label,translation]=vocabulary[game][index];
  const person=game==='actionWords' || game==='feelingWords';
  const explanation=person?'I’m '+label+'.':'The '+label+'.';
  const prompt=person?'Who is '+label+'?':'Find the '+label+'!';
  return {label,translation,explanation,prompt};
}
