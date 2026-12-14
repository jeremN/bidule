// Display name, English prompt, narration, illustrative wind speed and rainfall.
export const forecasts = {
  soleil:['Soleil','It’s sunny!','Le soleil éclaire la vallée.',5,0],
  vent:['Vent','It’s windy!','Le vent emporte les feuilles. Regarde la manche à air !',32,0],
  pluie:['Pluie','It’s raining!','La pluie remplit le pluviomètre.',14,8],
  tempete:['Tempête','There’s a windstorm!','Le vent souffle très fort sur toute la vallée. On reste à l’abri.',95,17],
  orage:['Orage','I hear thunder!','On voit l’éclair avant d’entendre le tonnerre.',42,15],
  tornade:['Tornade','Look, a tornado!','Sous un nuage d’orage, un tourbillon d’air touche le sol. C’est une tornade.',48,4],
  grele:['Grêle','It’s hailing!','Des petits morceaux de glace tombent du nuage et rebondissent.',25,0],
  brume:['Brouillard','It’s foggy!','De minuscules gouttes d’eau flottent près du sol. On voit moins loin.',3,0],
  neige:['Neige','It’s snowing!','Des cristaux de glace tombent en flocons.',8,0]
};

// Static paths drawn on a 64-unit grid, shared by the diorama and listening games.
const puff = '<path fill="#dcecff" d="M13 35C0 35 1 17 14 17C17 1 40 1 43 15C61 9 66 35 51 35Z"/>';
const gust = '<path fill="none" stroke="#2864ab" stroke-width="5" d="M6 22H32C48 22 42 5 31 12M4 33H49C63 33 60 17 51 21M11 44H32C50 44 43 61 33 54"/>';
const symbols = {
  soleil:'<path d="M32 3V9M32 55V61M3 32H9M55 32H61M11 11L16 16M48 48L53 53M11 53L16 48M48 16L53 11" stroke="#ed8219" stroke-width="6"/><circle fill="#ffcf31" cx="32" cy="32" r="17"/>',
  pluie:puff+'<path stroke="#267eda" stroke-width="6" d="M17 43L12 54M33 43L28 54M49 43L44 54"/>',
  vent:gust+'<path fill="#90db54" d="M10 6Q23 3 26 15Q14 19 10 6Z"/>',
  tempete:'<path fill="#8da4cb" d="M4 29Q0 15 13 14Q23 -2 41 11Q60 8 61 28Z"/><g transform="translate(0 14) scale(.93 .79)">'+gust+'</g>',
  orage:puff+'<path fill="#ffd532" d="M31 23L20 43H32L26 61L49 34H37L44 23Z"/>',
  tornade:'<path fill="#8794b8" d="M4 9Q32 0 60 9L55 20L11 22ZM14 27L53 24L45 35L20 37ZM22 42L42 39L33 48L39 59L26 53Z"/>',
  grele:puff+'<g fill="#9ce5ff"><circle cx="16" cy="46" r="6"/><circle cx="32" cy="55" r="6"/><circle cx="48" cy="46" r="6"/></g>',
  brume:'<circle cx="34" cy="24" r="16" fill="#ffd67a"/><path stroke="#546987" stroke-width="6" d="M6 26H47M16 36H58M6 46H43M21 56H51"/>',
  neige:'<path fill="none" stroke="#348ad4" stroke-width="5" d="M32 4V60M7 17L57 47M7 47L57 17M24 9L32 16L40 9M24 55L32 48L40 55M8 27L18 24L16 14M8 37L18 40L16 50M56 27L46 24L48 14M56 37L46 40L48 50"/>'
};

export function weatherSymbol(key) {
  return `<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#243450" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${symbols[key]}</svg>`;
}
