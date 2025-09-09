function Alien_numeral(string) {
    const symbol = { A:1, B:5, Z:10, L:50, C:100, D:500, R:1000 };
    return string
        .split('')
        .reduce((acc, curr, i, arr) => acc + (symbol[curr] < (symbol[arr[i+1]] || 0) ? -symbol[curr] : symbol[curr]), 0);
}


console.log(Alien_numeral('AAA'));      
console.log(Alien_numeral('LBAAA'));    
console.log(Alien_numeral('RCRZCAB'));  