// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaDeAmigos = [];

function agregarAmigo() {

  let nombre = document.getElementById ("amigo").value;
 
  if (nombre.trim().length === 0) {

    alert ("Por favor, inserte un nombre.");

    } else {

      listaDeAmigos.push(nombre);
      limpiarCaja();

  }

  listaDeAmigosSeleccionados();
  
};


function limpiarCaja () {

  document.querySelector ("#amigo").value = "";
    
};


function listaDeAmigosSeleccionados() {

  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = " ";
  
  for (let i = 0; i < listaDeAmigos.length; i++) {

    let nuevoAmigo = document.createElement('li');
    nuevoAmigo.textContent = listaDeAmigos[i];
    lista.appendChild(nuevoAmigo);
    
  }
  
};

function sortearAmigo() {


  if (listaDeAmigos.length === 0) {

    alert('No hay suficientes amigos. Por favor, digite un nombre');
    
  } else {

  let sorteo = Math.floor(Math.random() * listaDeAmigos.length);
  let amigoSorteado = listaDeAmigos[sorteo];
  let Resultado = document.getElementById("resultado");
  Resultado.innerHTML = `El amigo sorteado es: ${amigoSorteado}`;
  
  }
};




