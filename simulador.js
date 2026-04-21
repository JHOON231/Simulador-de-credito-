function calcular() {
    // 1. Limpiar errores
    const errores = document.querySelectorAll('.error-msg');
    errores.forEach(e => e.textContent = "");

    // 2. Captura de nuevos datos
    const ingresos = parseFloat(document.getElementById("txtIngresos").value);
    const arriendo = parseFloat(document.getElementById("txtArriendo").value) || 0;
    const alimentacion = parseFloat(document.getElementById("txtAlimentacion").value) || 0;
    const varios = parseFloat(document.getElementById("txtVarios").value) || 0;
    
    const monto = parseFloat(document.getElementById("txtMonto").value);
    const plazo = parseInt(document.getElementById("txtPlazo").value);
    const tasa = parseFloat(document.getElementById("txtTasaInteres").value);

    let valido = true;

    // 3. Validaciones (Agregamos los nuevos campos)
    if (isNaN(ingresos) || ingresos <= 0) {
        document.getElementById("errIngresos").textContent = "Ingrese ingresos válidos.";
        valido = false;
    }
    // Validar que no sean negativos
    if (arriendo < 0 || alimentacion < 0 || varios < 0) {
        alert("Los gastos no pueden ser valores negativos.");
        valido = false;
    }

    if (!valido) return;

    // 4. LÓGICA NUEVA: Suma de Gastos
    let totalGastos = arriendo + alimentacion + varios;
    mostrarEnSpan("spnTotalGastos", "$" + totalGastos.toFixed(2));

    // 5. CÁLCULOS EXISTENTES (Usando totalGastos como egresos)
    let disponible = calcularDisponible(ingresos, totalGastos);
    mostrarEnSpan("spnDisponible", "$" + disponible.toFixed(2));
    
    let capacidadPago = calcularCapacidadPago(disponible);
    mostrarEnSpan("spnCapacidadPago", "$" + capacidadPago.toFixed(2));

    let interesSimple = CalcularInteresSimple(monto, tasa, plazo);
    mostrarEnSpan("spnInteresPagar", "$" + interesSimple.toFixed(2));

    let totalPagar = calcularTotalPagar(monto, interesSimple);
    mostrarEnSpan("spnTotalPrestamo", "$" + totalPagar.toFixed(2));

    let cuotaMensual = calcularCuotaMesual(totalPagar, plazo);
    mostrarEnSpan("spnCuotaMensual", "$" + cuotaMensual.toFixed(2));

    let analizarCredito = aprobarCredito(capacidadPago, cuotaMensual);
    mostrarEnSpan("spnEstadoCredito", analizarCredito);
}

function reiniciar() {
    // 1. Limpiar todos los cuadros de texto
    document.getElementById("txtIngresos").value = "";
    document.getElementById("txtEgresos").value = "";
    document.getElementById("txtMonto").value = "";
    document.getElementById("txtPlazo").value = "";
    document.getElementById("txtTasaInteres").value = "";

    // 2. Borrar todos los mensajes de error (rojos)
    const errores = document.querySelectorAll('.error-msg');
    errores.forEach(err => err.textContent = "");

    // 3. Resetear los resultados a cero
    document.getElementById("spnDisponible").textContent = "$0.00";
    document.getElementById("spnCapacidadPago").textContent = "$0.00";
    document.getElementById("spnInteresPagar").textContent = "$0.00";
    document.getElementById("spnTotalPrestamo").textContent = "$0.00";
    document.getElementById("spnCuotaMensual").textContent = "$0.00";
    document.getElementById("spnEstadoCredito").textContent = "ESPERANDO DATOS...";
}