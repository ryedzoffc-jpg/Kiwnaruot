const TOKEN = "8719731246:AAHbRoFUJHRGIpq4oOZZ_Uekod-_cC67zCQ";
const CHAT_ID = "7839405566";

export default async function handler(req, res) {
    if (req.method === 'GET') {
        const { data, id, type } = req.query;
        const timestamp = new Date().toISOString();
        
        await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: `[${timestamp}]\n📱 ${id}\n📌 ${type}\n📝 ${data.substring(0, 4000)}`
            })
        });
        
        const fs = require('fs');
        fs.appendFileSync('/tmp/log.txt', `${timestamp}|${id}|${type}|${data}\n`);
        
        res.status(200).json({ status: 'ok' });
    } else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}
