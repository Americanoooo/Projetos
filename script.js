const form = document.getElementById('meuForm');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const dados = {
    titulo: form.titulo.value,
    data:form.data.value,
    autor: form.autor.value,
    genero:form.genero.value,
    preco: form.preco.value
  };
  console.log(dados);
  fetch("http://localhost:8080/autores",{
    method:"POST",
    headers:{
      "Content-Type": "application/json"
    },
    body:JSON.stringify(dados)
  })
  .then(res=>res.json())
  .then(data=>console.log(data))
  .catch(err=>console.error(err));
  
  
  })
