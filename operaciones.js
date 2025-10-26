const fs = require('fs');

function registrar(nombre, edad, animal, color, enfermedad) {
   const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
   const nuevaCita = { nombre, edad, animal, color, enfermedad };
   citas.push(nuevaCita);
   fs.writeFileSync('citas.json', JSON.stringify(citas, null, 2));
    console.log('Cita registrada exitosamente.');
}

function leer() {
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
    console.log("Citas registradas:");
    citas.forEach((cita, index) => {
        console.log(`Cita ${index + 1}:`);
        console.log(`Nombre: ${cita.nombre}`);
        console.log(`Edad: ${cita.edad}`);
        console.log(`Animal: ${cita.animal}`);
        console.log(`Color: ${cita.color}`);
        console.log(`Enfermedad: ${cita.enfermedad}`);
        console.log('------------------');
    });
}

module.exports = { registrar, leer };