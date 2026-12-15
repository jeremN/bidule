// The name stays in local storage and is never part of a speech prompt.
export function letters(value:string|null) {
  const clean=(value || '').normalize('NFC').toLocaleUpperCase('fr').match(/\p{Script=Latin}/gu);
  return clean?.length ? clean : Array.from('PIAF');
}

export function alphabetChoices(name:string[],target:string,hard:boolean) {
  const others=[...new Set([...name,...'AEMOILPT'])].filter(c=>c!==target);
  return [target,...others.slice(0,hard?2:1)];
}
