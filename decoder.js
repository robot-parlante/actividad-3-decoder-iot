const ENDPOINT = "https://mpab3475e4567ee98b2d.free.beeceptor.com/data";

async function obtenerDatos() {
    try {
        const response = await fetch(ENDPOINT);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const datos = await response.json();

        for (const registro of datos) {
            if (!registro.hexData) {
                continue;
            }

            decodificarRegistro(registro);
        }
    } catch (error) {
        console.error("Error:", error.message);
    }
}

function decodificarRegistro(registro) {
    const buffer = Buffer.from(registro.hexData, "hex");

    if (buffer.length !== 12) {
        console.error("El campo hexData debe contener exactamente 12 bytes.");
        return;
    }

    const temperatura = buffer.readFloatLE(0);
    const humedad = buffer.readFloatLE(4);
    const presion = buffer.readFloatLE(8);

    console.log("\nDATOS DEL DISPOSITIVO");
    console.log(`Dispositivo: ${registro.device}`);
    console.log(`Fecha: ${registro.timestamp}`);
    console.log(`HexData: ${registro.hexData}`);

    console.log("\nVALORES DECODIFICADOS");
    console.log(`Dispositivo: ${registro.device}`);
    console.log(`Fecha: ${registro.timestamp}`);
    console.log(`Temperatura: ${temperatura.toFixed(2)} °C`);
    console.log(`Humedad: ${humedad.toFixed(1)} %`);
    console.log(`Presión: ${presion.toFixed(1)} hPa`);
}

obtenerDatos();
