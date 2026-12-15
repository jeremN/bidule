export const labels={
  rabbit:'Le lapin',mouse:'La souris',fox:'Le renard',
  duck:'Le canard',owl:'La chouette',tit:'La mésange',
  bee:'L’abeille',butterfly:'Le papillon',ladybird:'La coccinelle',
  burrow:'Le terrier',pond:'La mare',hive:'La ruche',
  grass:'L’herbe',leaf:'La feuille',seed:'La graine',caterpillar:'La chenille'
};
export type Picture=keyof typeof labels;
export type WildlifeGame='habitats'|'animalGroups'|'foodChain';

const places=[
  ['rabbit','burrow','Où le lapin peut-il se cacher sous terre ?','Qui creuse ce terrier avec ses pattes ?','Le lapin de garenne creuse un terrier pour se mettre à l’abri.'],
  ['duck','pond','Où le canard peut-il nager ?','Qui nage sur la mare avec ses pattes palmées ?','Les pattes palmées du canard l’aident à avancer sur la mare.'],
  ['bee','hive','Où l’abeille peut-elle rapporter du nectar ?','Qui rapporte du nectar à la ruche ?','Les abeilles de la ruche transforment le nectar des fleurs en miel.']
] as const;
const groups=[
  [['rabbit','fox','mouse'],'les mammifères','Cherche les poils.','Ces mammifères ont des poils. Les petits boivent le lait de leur mère.'],
  [['duck','owl','tit'],'les oiseaux','Cherche un bec et des plumes.','Tous les oiseaux ont des plumes et un bec.'],
  [['bee','butterfly','ladybird'],'les insectes','Cherche les antennes.','Ces insectes adultes ont six pattes et deux antennes.']
] as const;
const chains=[
  [['grass','rabbit','fox'],'Le lapin mange de l’herbe. Le renard peut manger le lapin.'],
  [['leaf','caterpillar','tit'],'La chenille mange la feuille. La mésange peut manger la chenille.'],
  [['seed','mouse','owl'],'La souris mange la graine. La chouette peut manger la souris.']
] as const;

export type Round={
  sample:Picture[];answers:Picture[];options:Picture[];prompt:string;clue:string;fact:string
};
export function natureRound(game:WildlifeGame,step:number,hard:boolean):Round{
  if(game==='habitats'){
    const [animal,home,forward,reverse,fact]=places[step];
    const answer=hard?animal:home;
    return {sample:[hard?home:animal],answers:[answer],options:places.flatMap((pair,i)=>
      hard || i===step || i===(step+1)%3?[pair[hard?0:1]]:[]),
      prompt:hard?reverse:forward,clue:fact,fact};
  }
  if(game==='animalGroups'){
    const [members,name,clue,fact]=groups[step];
    const answers=members.slice(0,hard?3:2);
    const others=groups.flatMap(([items],i)=>i===step?[]:items.slice(0,hard && (i+3-step)%3<=step?2:1));
    return {sample:[],answers,options:[...answers,...others],prompt:'Trouve '+name+'.'+(hard?'':' '+clue),clue,fact};
  }
  const [chain,fact]=chains[step];
  const answers=chain.slice(hard?0:1);
  return {sample:hard?[]:[chain[0]],answers,options:answers,
    prompt:hard?'Commence par la plante ou sa graine. Puis trouve qui la mange.':'Qui mange ce qui est dans la première case ?',
    clue:fact,fact};
}
