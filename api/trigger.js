export default async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    try {
        const { fromDate, toDate, unitCode } = req.body;

        // 1️⃣ Get OAuth Token from SAP BTP
        const tokenResponse = await fetch(process.env.OAUTH_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + Buffer.from(
                    process.env.CLIENT_ID + ':' + process.env.CLIENT_SECRET
                ).toString('base64')
            },
            body: 'grant_type=client_credentials'
        });

        if (!tokenResponse.ok) {
            const err = await tokenResponse.text();
            return res.status(500).json({ message: 'OAuth failed', error: err });
        }

        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;

        // 2️⃣ Call SAP CPI iFlow
        const cpiResponse = await fetch(process.env.CPI_IFLOW_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                fromDate,
                toDate,
                unitCode
            })
        });

        const responseText = await cpiResponse.text();

        return res.status(cpiResponse.status).json({
            message: 'CPI Response received',
            data: responseText
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}