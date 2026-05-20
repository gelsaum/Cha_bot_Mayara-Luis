require('dotenv').config();

const BASE_URL = process.env.URUTAU_API_URL || "https://studioferreira.codeart.com.py/api/v1";
const API_KEY = process.env.URUTAU_API_KEY;

const headers = {
    "X-Tenant-Key": API_KEY,
    "X-Branch-ID": "1",
    "Content-Type": "application/json"
};

async function run() {
    console.log('Testing GET /especialidades...');
    let espId = null;
    try {
        const res = await fetch(`${BASE_URL}/especialidades`, { headers });
        console.log('Status /especialidades:', res.status);
        const data = await res.json();
        console.log('/especialidades response:', JSON.stringify(data, null, 2));
        if (data.success && data.data && data.data.especialidades && data.data.especialidades.length > 0) {
            espId = data.data.especialidades[0].id;
        }
    } catch (e) {
        console.error('Error in /especialidades:', e.message);
    }

    console.log('\nTesting GET /sucursales/1/empleados with no params...');
    try {
        const res = await fetch(`${BASE_URL}/sucursales/1/empleados`, { headers });
        console.log('Status /sucursales/1/empleados:', res.status);
        const data = await res.json();
        console.log('/sucursales/1/empleados response (trimmed):', JSON.stringify(data, null, 2).substring(0, 500));
    } catch (e) {
        console.error('Error in /sucursales/1/empleados:', e.message);
    }

    if (espId) {
        console.log(`\nTesting GET /sucursales/1/empleados?especialidad_id=${espId}...`);
        try {
            const res = await fetch(`${BASE_URL}/sucursales/1/empleados?especialidad_id=${espId}`, { headers });
            console.log('Status /sucursales/1/empleados with spec:', res.status);
            const data = await res.json();
            console.log('Response:', JSON.stringify(data, null, 2).substring(0, 500));
        } catch (e) {
            console.error('Error:', e.message);
        }
    }

    console.log('\nTesting GET /servicios with params (especialidad_id=1, etc.)...');
    try {
        const res = await fetch(`${BASE_URL}/servicios?especialidad_id=1`, { headers });
        console.log('Status /servicios:', res.status);
        const data = await res.json();
        console.log('/servicios response (trimmed):', JSON.stringify(data, null, 2).substring(0, 500));
    } catch (e) {
        console.error('Error in /servicios with spec:', e.message);
    }
}

run();
