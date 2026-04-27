//Método de limpeza e validação

const email ="     fiap@email.com      ";
const emaillimpo= email.trim(); //remove espaços (Inicio e fim)
console.log(emaillimpo)


//Valida: Verifica se o dominio é válido

if(emaillimpo.includes("@")){                   // valida se inclui oq esta dentro
    console.log("email válido")
}else{
    console.log("email inváldo")
}

//Métodos de transformação de texto (split, toLowCase,Join)

const tituloArtigo= "Aprendendo javascript RAIZ";
// DEIXA O TESTO EM MAIUSCULO OU MINUSCULO toLowerCase,toUpperCase
const texto1 = tituloArtigo.toLowerCase();              // converte para minusculo
console.log(texto1);
// transforma txt em array ou seja uma lista se der espaco separa por palavra senao separa cada letra
const texto2= tituloArtigo.split(" ");
console.log(texto2);

//o join faz o inverso el junta tudo em uma unica string
const texto3 = texto2.join("_");
console.log(texto3);

//metodo tofixed

const precoProduto=199.99;
const desconto= 0.15; //15%
const precoFinal= precoProduto * (1- desconto);
console.log (precoFinal);
console.log(`R$ ${precoFinal.toFixed(2)}`)

