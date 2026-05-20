require('dotenv').config();

const EVOLUTION_API_URL = process.env.EVOLUTION_API_URL;
const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY;
const INSTANCE_NAME = process.env.EVOLUTION_INSTANCE_NAME;

async function setWebhook() {
    // Pegar o URL do ngrok
    let ngrokUrl = null;
    try {
        const res = await fetch('http://127.0.0.1:4040/api/tunnels');
        const json = await res.json();
        const tunnel = json.tunnels.find(t => t.proto === 'https');
        if (tunnel) ngrokUrl = tunnel.public_url;
    } catch (e) {
        console.error('Ngrok não encontrado em 127.0.0.1:4040');
    }

    if (!ngrokUrl) {
        console.error('Não foi possível obter o URL do ngrok. Certifique-se de que o tunnel.js está rodando.');
        return;
    }

    const webhookUrl = `${ngrokUrl}/webhook`;
    console.log(`Setting webhook to: ${webhookUrl}`);

    try {
        const response = await fetch(`${EVOLUTION_API_URL}/webhook/set/${INSTANCE_NAME}`, {
            method: 'POST',
            headers: {
                'apikey': EVOLUTION_API_KEY,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                webhook: {
                    url: webhookUrl,
                    enabled: true,
                    byEvents: false,
                    events: [
                        "MESSAGES_UPSERT",
                        "MESSAGES_UPDATE",
                        "CONNECTION_UPDATE"
                    ]
                }
            })
        });

        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error setting webhook:', error);
    }
}

setWebhook();
