require('dotenv').config();

const BASE_URL = process.env.URUTAU_API_URL;
const API_KEY = process.env.URUTAU_API_KEY;

const headers = {
    "X-Tenant-Key": API_KEY,
    "Content-Type": "application/json"
};

async function test() {
    console.log('--- Testing /info ---');
    try {
        const resInfo = await fetch(`${BASE_URL}/info`, { headers });
        const info = await resInfo.json();
        console.log('Info:', JSON.stringify(info, null, 2));

        if (info.success && info.data.sucursales.length > 0) {
            const branchId = info.data.sucursales[0].id;
            console.log(`\nUsing Branch ID: ${branchId}`);
            headers["X-Branch-ID"] = String(branchId);

            console.log('\n--- Testing /servicios ---');
            const resServ = await fetch(`${BASE_URL}/servicios?empresa_id=1`, { headers });
            const serv = await resServ.json();
            console.log('Servicios:', JSON.stringify(serv, null, 2));
            
            console.log('\n--- Testing /sucursales/${branchId}/empleados ---');
            const resEmp = await fetch(`${BASE_URL}/sucursales/${branchId}/empleados`, { headers });
            const emp = await resEmp.json();
            console.log('Empleados:', JSON.stringify(emp, null, 2));
        }
    } catch (e) {
        console.error('Error:', e);
    }
}

test();
