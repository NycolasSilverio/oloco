// bigDataOOP.js
// SISTEMA DE RELATÓRIOS DO AEROPORTO - VERSÃO PRODUÇÃO (PRO)

class Voo {
    constructor(codigo, companhia, status, passageiros) {
        this.codigo = codigo;
        this.companhia = companhia;
        this.status = status;
        this.passageiros = passageiros;
    }
}

// Base de dados simulada
const frotaAtiva = [
    new Voo("G3-111", "Gol", "Confirmado", 150),
    new Voo("LA-222", "Latam", "Atrasado", 200),
    new Voo("AD-333", "Azul", "Atrasado", 120),
    new Voo("AF-444", "AirFrance", "No Solo", 300)
];

console.log("=== RELATÓRIO AEROPORTUÁRIO ===");

// 1. Códigos dos voos atrasados (Filtra pelo status e mapeia para retornar só o código)
const codigosAtrasados = frotaAtiva
    .filter(voo => voo.status === "Atrasado")
    .map(voo => voo.codigo);

console.log("Voos Atrasados:", codigosAtrasados);


// 2. Soma de todos os passageiros (Acumula o total começando em 0)
const totalPassageiros = frotaAtiva.reduce((total, voo) => total + voo.passageiros, 0);

console.log("Total de Passageiros voando:", totalPassageiros);