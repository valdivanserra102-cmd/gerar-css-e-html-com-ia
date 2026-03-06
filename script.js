let botao = document.querySelector(".botao-gerar")

let endpoint = "https://api.groq.com/openai/v1/chat/completions"

async function gerarCodigo(){

let texto = document.querySelector(".caixa-texto").value
let bloco = document.querySelector(".bloco-codigo")
let preview = document.querySelector(".resultado-codigo")

bloco.textContent = "Gerando código..."

try{

let resposta = await fetch("https://corsproxy.io/?"+endpoint,{
method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization": "Bearer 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"
},

body:JSON.stringify({

model:"llama-3.3-70b-versatile",

messages:[
{
role:"system",
content:"Você é um gerador de código visual. Sempre gere HTML e CSS que mostre algo visível na tela. Primeiro escreva <style> com o CSS e depois o HTML. Não escreva explicações. O resultado precisa renderizar no navegador."
},
{
role:"user",
content:texto
}
]

})

})

let dados = await resposta.json()

let codigo = dados.choices[0].message.content

bloco.textContent = codigo

preview.srcdoc = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>
<body>
${codigo}
</body>
</html>
`

}catch(erro){

console.log(erro)

bloco.textContent = "Erro ao conectar com a IA"

}

}

botao.addEventListener("click", gerarCodigo)