
// Desafio 1: Padronização de Nomes
export function standardizeNames(names: string[]): string[] {
  if (names.length === 0) {
    return [];
  }
  
  const result = [];
  
  for (let i = 0; i < names.length; i++) {
    const name = names[i];
    
    if (!name || name === '') {
      result.push('');
      continue;
    }
    
    const cleanName = name.trim();
    const words = cleanName.split(/\s+/);
    
    const capitalizedWords = [];
    for (const word of words) {
      if (word.length > 0) {
        const firstLetter = word.charAt(0).toUpperCase();
        const restOfWord = word.slice(1).toLowerCase();
        capitalizedWords.push(firstLetter + restOfWord);
      }
    }
    
    result.push(capitalizedWords.join(' '));
  }
  
  return result;
}

// Desafio 2: Agrupamento por Cidade
export type Person = { name: string; city: string };

export function groupByCity(people: Person[]): Record<string, string[]> {
  const cityGroups: Record<string, string[]> = {};
  
  people.forEach(person => {
    const cityName = person.city;
    const personName = person.name;
    
    if (!cityGroups[cityName]) {
      cityGroups[cityName] = [];
    }
    
    cityGroups[cityName].push(personName);
  });
  
  return cityGroups;
}

// Desafio 3: Anagrama de Palíndromo
export function canFormPalindrome(text: string): boolean {
  if (text === '') {
    return true;
  }
  
  let cleanText = text.toLowerCase();
  cleanText = cleanText.replace(/[^a-záàâãçéêíóôõú]/g, '');
  
  const letterCount: { [key: string]: number } = {};
  
  for (let i = 0; i < cleanText.length; i++) {
    const letter = cleanText[i];
    if (letterCount[letter]) {
      letterCount[letter]++;
    } else {
      letterCount[letter] = 1;
    }
  }
  
  let oddFrequencyCount = 0;
  
  for (const letter in letterCount) {
    if (letterCount[letter] % 2 === 1) {
      oddFrequencyCount++;
    }
  }
  
  return oddFrequencyCount <= 1;
}
