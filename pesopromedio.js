let persona1 = prompt("Ingrese el peso de la persona 1");
let persona2 = prompt("Ingrese el peso de la persona 2");
let persona3 = prompt("Ingrese el peso de la persona 3");
let persona4 = prompt("Ingrese el peso de la persona 4");
let persona5 = prompt("Ingrese el peso de la persona 5");

let personOneDecimal = parseFloat(persona1);
let personTwoDecimal = parseFloat(persona2);
let personThreeDecimal = parseFloat(persona3);
let personFourDecimal = parseFloat(persona4);
let personFiveDecimal = parseFloat(persona5);

function calcularPromedio(p1, p2, p3, p4, p5){
    let promedio = (p1 + p2 + p3 + p4 + p5) / 5
    alert("El promedio del peso de las 5 personas es: " + promedio)
    
}
calcularPromedio(personOneDecimal, personTwoDecimal, personThreeDecimal, personFourDecimal, personFiveDecimal);