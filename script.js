function mostrarResultado(resultado){
  document.getElementById('resultado').value = resultado;
}

function suma(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(elemento1 + elemento2);
}

function resta(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(elemento1 - elemento2);
}

function multiplicacion(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(elemento1 * elemento2);
}

function division(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(elemento1 / elemento2);
}

function potencia(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(Math.pow(elemento1, elemento2));
}

function raiz(){
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(Math.sqrt(elemento2));
}

function absoluto(){
  let elemento2 = +document.getElementById('num2').value;
  mostrarResultado(Math.abs(elemento2));
}

function aleatorio(){
  let elemento1 = +document.getElementById('num1').value;
  let elemento2 = +document.getElementById('num2').value;
  elemento1 = elemento1 + 1;
  mostrarResultado(Math.floor(Math.random() * (elemento1 - elemento2) + elemento2));
}

function redondear(){
  let resultado = +document.getElementById('resultado').value;
  mostrarResultado(Math.round(resultado));
}

function piso(){
  let resultado = +document.getElementById('resultado').value;
  mostrarResultado(Math.floor(resultado));
}

function techo(){
  let resultado = +document.getElementById('resultado').value;
  mostrarResultado(Math.ceil(resultado));
}