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

//DOM ( DOCUMENT OBJECT MODEL) MODELO DE DOCUMENTO
//PERMITE O JAVASCRIPT CONVERSAR COM O NAVEGADOR
//PARA MANIPULAR O HTML E CSS.

const titulo = document.getElementById("titulo");
titulo.innerText ="Dom transformando o texto";
titulo.style.color="blue";

const produtos =[
    {nome:"Teclado gamer",preco:200,emPromocao:true},
    {nome:"Mouse gamer",preco:150,emPromocao:false},
    {nome:"monitor,",preco:1300,emPromocao:true},
    {nome:"Mouse Pad",preco:50,emPromocao:false},
];

console.log(produtos)
const container=document.getElementById("lista-produtos");
const mostrartotal = document.getElementById("resultado-total");

function produtosCard(lista){
    mostrartotal.innerHTML="";
    const htmlProdutos= lista.map(item => ` 
        <div class="card">
            <h3>${item.nome}</h3>
            <p>Preço R$ ${item.preco}</p>
            ${item.emPromocao ? '<span>Promoção</span>': ''}
        </div>
        `).join(""); //transforma o array em uma unica string

        container.innerHTML=htmlProdutos;
}
// produtosCard(produtos);

// FILTER - CRIA UMA NOVA LISTA APENAS COM O QUE PESQUISAR

function filtrarPromocoes(){
    const promocionais = produtos.filter(item => item.emPromocao);
    produtosCard(promocionais);
}

// REDUCE - Reduz o array em um unico valor(soma de preços)

function calcularTotal(){
    const total = produtos.reduce((acumulador,item)=>{
        return acumulador + item.preco
    },0);
    mostrartotal.innerText = `Valor Total R$ ${total}`;
}