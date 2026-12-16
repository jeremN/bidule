// Station, English label, French clue, action, observation to repeat.
export const immersion={
  veterinaire:[
    ['chien','dog','le chien','Listen to the dog.','I hear a dog.'],
    ['chat','cat','le chat','Weigh the cat.','I see a cat.'],
    ['lapin','rabbit','le lapin','Help the rabbit.','I can help the rabbit.']
  ],
  potager:[
    ['abeille','bee','l’abeille','Watch the bee.','The bee can fly.'],
    ['ver','worm','le ver','Watch the worm.','The worm can dig.'],
    ['carotte','carrot','la carotte','Pull the carrot.','I have a carrot.']
  ],
  meteo:[
    ['pluie','rain','la pluie','Make it rain.','I hear the rain.'],
    ['couleurs','rainbow','l’arc-en-ciel','Make a rainbow.','I see a rainbow.'],
    ['neige','snow','la neige','Make it snow.','I love the snow.']
  ],
  musique:[
    ['tambour','drum','le tambour','Play the drum.','I play the drum.'],
    ['xylophone','xylophone','le xylophone','Play the xylophone.','I play the xylophone.'],
    ['piano','piano','le piano','Play the piano.','I play the piano.']
  ],
  aquarium:[
    ['poissons','fish','les poissons','Watch the fish.','The fish can swim.'],
    ['sousmarin','submarine','le sous-marin','Dive down.','I see a submarine.'],
    ['epave','shipwreck','l’épave','Look for treasure.','I see a shipwreck.']
  ],
  maison:[
    ['lavabo','sink','le lavabo','Wash your hands.','I use the sink.'],
    ['linge','washing machine','la machine à laver','Wash the clothes.','The washing machine spins.'],
    ['etendoir','drying rack','l’étendoir','Hang up the clothes.','I use the drying rack.']
  ],
  ville:[
    ['tram','tram','le tramway','Ride the tram.','I ride the tram.'],
    ['bateau','boat','le bateau','Ride the boat.','I ride the boat.'],
    ['telepherique','cable car','le téléphérique','Go up high.','I ride the cable car.']
  ],
  ferme:[
    ['tracteur','tractor','le tracteur','Drive the tractor.','I drive the tractor.'],
    ['semoir','seed drill','le semoir','Plant the seeds.','The seed drill plants seeds.'],
    ['moissonneuse','combine harvester','la moissonneuse','Harvest the wheat.','I see a combine harvester.']
  ]
};

export function englishPlan(words){
  return {
    title:'In English',
    steps:words.map(([id,noun,,,phrase])=>[id,'Find the '+noun+'.',phrase])
  };
}
