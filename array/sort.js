let titulos = [1947, 1956, 1975, 2015, 2017, 2018, 2022];

titulos.sort((a, b) => b - a); //Deixa o array em ordem decrescente
console.log(`${titulos}`);

titulos.sort((a,b) => a - b); //Deixa o array em ordem crescente
console.log(`${titulos}`);

let timeGSW = ["Stephen Curry", "Kuminga", "Jimmy Butler", "Draymond Green", "Al Horford"];

timeGSW.sort((a, b) => a.localeCompare(b, "pt-BR")); //Deixa o array em ordem alfabética
console.log(`\n${timeGSW}`);

timeGSW.sort((a, b) => b.localeCompare(a, "pt-BR")); //Deixa o array em ordem alfabética inversa
console.log(`${timeGSW}\n`);

const timesNBA = [
    {
        "nome": "Golden State Warriors",
        "Titulos": 7
    },
    {
        "nome": "Los Angeles Lakers",
        "titulos": 17,
    },
    {
        "nome": "Toronto Raptors",
        "titulos": 1
    }
];

timesNBA.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
console.log(timesNBA);