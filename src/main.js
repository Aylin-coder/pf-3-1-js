
/*export function addTwoNumbers(num1, num2) {
  return num1 + num2;
}*/

const suma = function(a,b){
  return a + b;
}

const resta = function(c,d){
  return c - d;
}

const multipl = function(e,f){
  return e * f;
}

const divis = function(g,h){
  return g / h;
}

const option = +prompt("Selecciona una opcion. ¿Que operacion quieres hacer?\n 1. Suma➕ \n 2.Resta➖\n 3. Multiplicacion✖\n 4. Division➗");
switch(option){
  case 1:
    const n1 = +prompt("Ingresa un numero");
    const n2 = +prompt("Ingresa otro numero");
    alert(suma(n1,n2));
    break;
  case 2:
    const n3 = +prompt("Ingresa un numero");
    const n4 = +prompt("Ingresa otro numero");
    alert(resta(n3,n4));
    break;
  case 3:
    const n5 = +prompt("Ingresa un numero");
    const n6 = +prompt("Ingresa otro numero");
    alert(multipl(n5,n6));
    break;
  case 4:
    const n7 = +prompt("Ingresa un numero");
    const n8 = +prompt("Ingresa otro numero");
    alert(divis(n7,n8));
    break;
  default:
    alert("⚠Debes ingresar una opcion valida, en numero⚠");
}