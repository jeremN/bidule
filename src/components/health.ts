export const route=[
  ['La bouche','Où mâches-tu la bouchée ?','Les dents coupent et écrasent les aliments. La salive les humidifie.'],
  ['L’œsophage','Quel tube conduit la bouchée vers le ventre ?','L’œsophage pousse la bouchée jusqu’à l’estomac.'],
  ['L’estomac','Quelle poche mélange la bouchée ?','L’estomac brasse les aliments avec des sucs digestifs.'],
  ['L’intestin grêle','Dans quel long tube enroulé les nutriments passent-ils dans le corps ?','L’intestin grêle laisse passer les nutriments qui nourrissent ton corps.']
];
export const families=[
  ['les fruits','La pomme, la poire et le raisin sont des fruits.'],
  ['les légumes','La carotte, le radis et le brocoli sont des légumes.'],
  ['les aliments faits avec des céréales','Le pain et les pâtes peuvent être faits avec du blé. Le riz est aussi une céréale.']
];
export const foodNames=['Pomme','Poire','Raisin','Carotte','Radis','Brocoli','Pain','Pâtes','Riz'];
export function foodChoices(step:number,hard:boolean){
  return foodNames.flatMap((_,i)=>hard || Math.floor(i/3)===step || i%3===step?[i]:[]);
}
export const brushing=[
  ['Brosse les dents du haut.','Devant, les incisives coupent les aliments.'],
  ['Brosse les dents du bas.','Au fond, les molaires écrasent les aliments.'],
  ['Brosse en haut et en bas.','Avec un adulte, brosse toutes les faces des dents deux minutes, matin et soir.']
];
export function teethToBrush(step:number,hard:boolean){
  const count=hard?6:4;
  return Array.from({length:2*count},(_,i)=>i).filter(i=>step===2 || Math.floor(i/count)===step);
}
