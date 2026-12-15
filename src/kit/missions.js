// Each scene shows a different part of the process. The child chooses the next machine.
export const missions = {
  ferme: {
    title:'Du grain au blé',
    steps:[
      ['tracteur','Qui retourne la terre avec sa charrue ?','La terre est prête.'],
      ['semoir','Qui dépose les graines en ligne ?','Les graines germent.'],
      ['moissonneuse','Des mois plus tard, qui récolte le blé ?','Bravo ! Les grains sont récoltés. On pourra en faire de la farine.']
    ]
  },
  chantier:{
    title:'Construis la route',
    steps:[
      ['bulldozer','Qui pousse la terre pour dégager le chemin ?','Le chemin est dégagé.'],
      ['niveleuse','Qui étale les cailloux avec sa longue lame ?','Les cailloux sont étalés.'],
      ['rouleau','Qui tasse les cailloux avec son gros cylindre ?','Bravo ! La base de la route est solide. On pourra poser le revêtement.']
    ]
  },
  port:{
    title:'Du bateau au camion',
    steps:[
      ['portique','Qui soulève le conteneur pour le sortir du bateau ?','Le conteneur est sur le quai.'],
      ['cavalier','Qui passe au-dessus du conteneur pour le porter à la pile ?','Le conteneur est rangé.'],
      ['chariot','Qui prend le conteneur sur la pile pour charger le camion ?','Bravo ! Le camion est chargé. Il peut partir en livraison.']
    ]
  }
};

export function journey(plan){
  let index=0,phase='choose';
  return {
    get index(){return index;},
    get phase(){return phase;},
    get target(){return plan.steps[index][0];},
    get question(){return plan.steps[index][1];},
    get result(){return plan.steps[index][2];},
    choose(id){
      if(phase!=='choose'||id!==this.target)return false;
      phase='ready';
      return true;
    },
    finish(id){
      if(phase!=='ready'||id!==this.target)return;
      phase=index===plan.steps.length-1?'done':'next';
    },
    next(){
      if(phase!=='next' && phase!=='done')return;
      index=phase==='done'?0:index+1;
      phase='choose';
    }
  };
}
