const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const precioHora = 5000;
let totalDia = 0;
let clientesConDescuento = 0;

rl.question("¿Cuántos clientes va a registrar hoy? ", function(cantidad) {

  let cantidadClientes = parseInt(cantidad);
  let i = 0;

  function registrarCliente() {

    if (i < cantidadClientes) {

      rl.question("Ingrese el nombre del cliente: ", function(nombre) {

        rl.question("Ingrese las horas de alquiler: ", function(horasInput) {

          let horas = parseInt(horasInput);

          let costoSinDescuento = horas * precioHora;
          let descuento = 0;

          if (horas > 12) {
            descuento = costoSinDescuento * 0.30;
            clientesConDescuento++;
          }

          let totalPagar = costoSinDescuento - descuento;

          let estado = (horas > 12) ? "CON DESCUENTO" : "SIN DESCUENTO";

          console.log("\n----- INFORMACIÓN DEL CLIENTE -----");
          console.log("Nombre del cliente:", nombre);
          console.log("Horas alquiladas:", horas);
          console.log("Costo sin descuento: $" + costoSinDescuento);
          console.log("Valor del descuento: $" + descuento);
          console.log("Total a pagar: $" + totalPagar);
          console.log("Estado:", estado);
          console.log("-----------------------------------\n");

          totalDia += totalPagar;
          i++;

          registrarCliente();

        });

      });

    } else {

      console.log("\n====== RESUMEN DEL DÍA ======");
      console.log("Cantidad total de clientes:", cantidadClientes);
      console.log("Ingreso total del día: $" + totalDia);
      console.log("Clientes que recibieron descuento:", clientesConDescuento);
      console.log("=============================");

      rl.close();
    }
  }

  registrarCliente();
});