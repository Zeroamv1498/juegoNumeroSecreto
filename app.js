let numeroSecreto = 0;
let numeroIntento = 0;
let ListaNumerosSorteados = [];
let numeroMaximo = 10;
function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;

}
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acerto, en la cantidad de intentos: ${numeroIntento} ${(numeroIntento === 1) ? 'vez' : 'veces' }, felicidades`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    }else{
        //El usuario no acerto
        if(numeroDeUsuario>numeroSecreto) {
            asignarTextoElemento('p','El  número es menor intente de nuevo.');

        }else{
          asignarTextoElemento('p','El  número es mayor intente de nuevo.');
        } 
        numeroIntento++;
        limpiarCaja();
       
    }
    return;
}
function limpiarCaja () {
 document.querySelector('#valorUsuario').value = '';
    
}
function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
    console.log(numeroGenerado);
    console.log(ListaNumerosSorteados);
    //Si ya se sortearon todos los numeros 
    if(ListaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');

    }else{
        //Si el numero generado esta incluido en la lista
        //Recursividad de la funcion

        if (ListaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto(); 
        }else{
            ListaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado; 
        }

    }  
}
function condicionesIniciales(){
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p', `Indique un número del 1 al ${numeroMaximo} `);
    numeroSecreto = generarNumeroSecreto();
    numeroIntento = 1;
}
function reinciarJuego () {
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros 
    //Generar el numero aleatorio
    //Inicializar el numero de intentos 
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego 
     document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    
}
condicionesIniciales();