/*

Demana una nota numèrica (0–10) i mostra un missatge segons el rang:

< 5 → “Suspès”

5–6.9 → “Aprovat”

7–8.9 → “Notable”

9–10 → “Excel·lent”

(if/else if o switch amb intervals).

const notaElemento = document.getElementById('mensaje');
const nota = prompt("Introduce la nota (0–10):");
let mensaje;

if (nota < 0 || nota > 10 || isNaN(nota)) {
    mensaje = "Nota no válida. Debe estar entre 0 y 10 y ser un número.";
} else if (nota < 5) {
    mensaje = "Suspès";
} else if (nota < 7) {
    mensaje = "Aprovat";
} else if (nota < 9) {
    mensaje = "Notable";
} else {
    mensaje = "Excel·lent";
}

notaElemento.textContent = mensaje;
*/


/*

2. Dia de la setmana
Demana un número del 1 al 7 i mostra quin dia de la setmana correspon (1 = Dilluns, …, 7 = Diumenge).
Utilitza un switch.


let msg = 'No es un valor valido';
const mostrarMsg = document.getElementById('mensaje'); 
let num;
do {
    num = prompt('Introduce un numero del 1 al 7:');
} while( isNaN(num))
    
//Comprobar que esta en el rango 1-7
if(num >= 1 && num <= 7) {
    switch(num) {
        case '1':
            msg = 'Lunes';
            break;
        case '2':
            msg = 'Martes';
            break;
        case '3':
            msg = 'Miercoles';
            break;
        case '4':
            msg = 'Jueves';
            break;
        case '5':
            msg = 'Viernes';
            break;
        case '6':
            msg = 'Sabado';
            break;
        case '7':
            msg = 'Domingo';
            break;
    }
}

mostrarMsg.textContent = msg;

*/



/*
3. Taula de multiplicar
Demana un número i mostra la seva taula de multiplicar del 1 al 10.
Fes-ho amb un for.


let num = prompt('¿Que tabla de multiplicar quieres?'); 


if(!isNaN(num)) {
    for(let i = 1; i <= 10; i++) {
        let result = i * num;
        console.log(`${i} x ${num} = ${result}`);
    }
}
*/



/*
4. Suma de números fins a N
Demana un número N i calcula la suma de tots els números de l’1 fins a N.
Utilitza un while.

let n;
let result = 0;

do {
    n = prompt('Introduce un numero n');
} while ( isNaN(n) );

n = Math.abs(n);

for (let i = 1; i <= n; i++) {
    result -= -i;        
}
console.log(`El resultado es ${result}`)
*/


/*
6. Comptador de números parells
Demana un número i mostra tots els números parells des de 1 fins al número donat.
Utilitza un for i un if dins el bucle.


let num;

do {
    num = prompt('Introduce un numero positivo');
} while(isNaN(num) || num < 0);

num = Math.floor(num);

for (let i = 1; i <= num; i++) {
    if(i%2==0) {
        console.log(i);
    }
}
*/

/*
7. Joc de l’endevina número
Genera un número aleatori entre 1 i 10.
Demana a l’usuari que l’endevini fins que ho aconsegueixi. Mostra missatge si s’ha encertat o si ha de provar un altre cop.
(while amb condició).


let num = Math.floor(Math.random() * 10);
let intento, acertado = false, cont = 0;

do{
    do {
        intento = prompt('Adivina el numero entre 1 y 10');
    } while(isNaN(intento) || intento < 0 || intento > 11);
    
    cont++;

    if(intento == num) acertado = true;
} while(!acertado)

alert(`Has adivinado el numero en ${cont} intentos`);
*/





/*
9. Pedra, paper o tisora
Demana a l’usuari que triï entre “pedra”, “paper” o “tisora”.

L’ordinador genera una elecció 'aleatòria'.

Mostra qui guanya segons les regles:

Pedra guanya tisora.

Tisora guanya paper.

Paper guanya pedra.

Empat si els dos trien el mateix.
*/

let aleatori = Math.floor(Math.random() * 3) + 1;
let user, ia;

do {
    user = prompt('Tria entre pedra, paper o tisora:')    
} while(user !== 'pedra' && user !== 'paper' && user !== 'tisora');

if(aleatori==1) ia = 'pedra';
else if(aleatori==2) ia = 'paper';
else ia = 'tisora';

if(user == ia) console.log(`Empat. IA: ${ia} User: ${user}`);
else {
    if(user=='pedra') {
        if(ia=='paper') console.log(`Gana IA. IA: ${ia} User: ${user}`);
        else console.log(`Gana User. IA: ${ia} User: ${user}`);
    } else if(user=='paper') {
        if(ia=='tisora') console.log(`Gana IA. IA: ${ia} User: ${user}`);
        else console.log(`Gana User. IA: ${ia} User: ${user}`);
    } else {
        if(ia=='pedra') console.log(`Gana IA. IA: ${ia} User: ${user}`);
        else console.log(`Gana User. IA: ${ia} User: ${user}`);
    }
}