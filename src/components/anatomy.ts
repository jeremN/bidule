export const anatomy=[
  {id:'brain',name:'Le cerveau',icon:2,
    role:'Ton cerveau t’aide à penser, à te souvenir et à bouger.',
    tryIt:'Pense à une chanson que tu connais. Peux-tu la fredonner ?',
    question:'Qui t’aide à te souvenir d’une chanson ?',hint:'Cherche dans la tête.',
    more:'Le cerveau reçoit des messages des sens. Quand tu choisis de lever la main, des messages circulent par la moelle épinière et les nerfs jusqu’aux muscles.',
    chapter:'12.1 et 13.2',game:'body'},
  {id:'lungs',name:'Les poumons',icon:1,
    role:'Tes poumons se remplissent d’air quand tu inspires.',
    tryIt:'Pose tes mains sur tes côtes et respire tranquillement. Sens-tu le mouvement ?',
    question:'Qui se remplit d’air quand tu respires ?',hint:'Cherche deux grandes formes roses dans la poitrine.',
    more:'Au bout de tout petits conduits, des sacs minuscules appelés alvéoles permettent à l’oxygène de passer dans le sang. Le dioxyde de carbone fait le chemin inverse.',
    chapter:'22.2 et 22.4',game:'organs'},
  {id:'muscles',name:'Les muscles',icon:5,
    role:'Tes muscles tirent sur les os pour te faire bouger.',
    tryIt:'Plie doucement ton bras. Avec ton autre main, touche le muscle au-dessus du coude.',
    question:'Qui tire sur les os pour plier ton bras ?',hint:'Cherche sur le bras.',
    more:'Les muscles qui déplacent le squelette sont reliés aux os par des tendons. Le biceps aide à plier le coude. Le triceps aide à le déplier.',
    chapter:'10.2 et 11.1',game:'body'},
  {id:'heart',name:'Le cœur',icon:0,
    role:'Ton cœur bat et fait circuler le sang dans ton corps.',
    tryIt:'Pose la main sur ta poitrine. Sens-tu les petits coups de ton cœur ?',
    question:'Qui fait boum boum dans ta poitrine ?',hint:'Cherche entre les deux poumons.',
    more:'Le cœur est un muscle creux. Une partie envoie le sang vers les poumons. L’autre envoie le sang riche en oxygène dans le reste du corps.',
    chapter:'19.1 et 19.3',game:'organs'},
  {id:'stomach',name:'L’estomac',icon:3,
    role:'Ton estomac mélange les aliments que tu avales.',
    tryIt:'Mime avec tes mains le mouvement du mélange, comme si tu pétrissais une pâte.',
    question:'Quelle poche mélange ce que tu as mangé ?',hint:'Cherche la poche orange sous les poumons.',
    more:'La bouchée descend dans un tube, l’œsophage. Dans l’estomac, elle est brassée et mélangée à un liquide appelé suc gastrique. Elle passe ensuite dans l’intestin grêle.',
    chapter:'23.4',game:'digestion'},
  {id:'intestine',name:'L’intestin grêle',icon:4,
    role:'Dans ce long tube replié, ton corps prend ce qui lui sert dans les aliments.',
    tryIt:'Dessine avec ton doigt un long chemin qui fait des virages sur ta paume.',
    question:'Quel long tube fait plein de virages dans ton ventre ?',hint:'Cherche sous l’estomac.',
    more:'La digestion se poursuit dans l’intestin grêle. Sa paroi porte de minuscules replis. La plupart des nutriments la traversent pour rejoindre le sang ou la lymphe.',
    chapter:'23.5 et 23.7',game:'digestion'}
] as const;
export type Part=typeof anatomy[number];
export type PartId=Part['id'];

export function riddles(random=Math.random){
  const cards=[...anatomy];
  for(let n=cards.length-1;n>0;n--){
    const i=Math.floor(random()*(n+1));
    [cards[n],cards[i]]=[cards[i],cards[n]];
  }
  return cards;
}

export function explanation(part:Part){
  return part.name+'. '+part.role+' '+part.tryIt;
}
