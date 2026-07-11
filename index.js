let vitorias = 68
let derrotas = 22

function saldo(vitorias, derrotas){
    return vitorias - derrotas;
}
let resultado = saldo(vitorias, derrotas);
console.log("O saldo de rankeadas é " + resultado);


let nivel = ""

if (vitorias < 10) {
    nivel = "Ferro"
}
else if (vitorias <= 20) {
    nivel = "Bronze"
}
else if (vitorias <= 50) {
    nivel = "Prata"
}
else if (vitorias <= 80) {
    nivel = "Ouro"
}
else if (vitorias <= 90) {
    nivel = "Diamante"
}
else if (vitorias <= 100) {
    nivel = "Lendário"
}
else if (vitorias >= 101) {
    nivel = "Imortal"
}
console.log ("O Herói tem de saldo de " + resultado + " está no nível de " + nivel )