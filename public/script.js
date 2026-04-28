
var nome = prompt("Qual é o seu nome?");
var renda = Number(prompt("Qual é a sua renda mensal?").replace(",", "."));

while (isNaN(renda)) {
    renda = Number(prompt("Qual é a sua renda mensal?").replace(",", "."));
}
var despesas = Number(prompt("Informe a quantidade de despesas. (Limite de 1 a 5)"));

while (isNaN(despesas)) {
    despesas = Number(prompt("Informe a quantidade de despesas. (Limite de 1 a 5)"));
}

if (despesas < 1) {
    despesas = 1;
}

if (despesas > 5) {
    despesas = 5;
}

var valor;
var soma = 0;
var resto = 0;
var classif;

for (let i = 1; i <= despesas; i++) {
    valor = parseFloat(prompt("Digite o valor da despesa " + i + ".").replace(",", "."));

     while (isNaN(valor))
        valor = parseFloat(prompt("Digite o valor da despesa " + i + ".").replace(",", "."));

    soma = soma + valor; 
}

if (soma > renda)
    classif = ("⚠️ Atenção: você gastou mais do que ganhou.");
else if (soma < renda) {
    resto = renda - soma;
    if (resto >= 0.3 * renda)
        classif = ("✅ Ótimo: boa margem de sobra.");
    else classif = ("🙂 Ok: dá para melhorar a sobra.")
}
else classif = ("⚠️ Atenção: você gastou o exato valor da sua renda.")

var result = `
Nome: ${nome}
Renda: ${renda.toFixed(2)}
Total de despesas: ${soma.toFixed(2)}
Sobra: ${resto.toFixed(2)}
Mensagem de classificação: ${classif}`

console.log(result);
alert(result);
