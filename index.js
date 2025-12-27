import fs from 'fs';
import axios from 'axios';
import FormData from 'form-data';

const API_URL = "https://ultra-fast-pdf-to-json-bounding-boxes.p.rapidapi.com/parse";

export async function parsePdf(filePath, apiKey) {
    const form = new FormData();
    form.append('file', fs.createReadStream(filePath));

    try {
        const response = await axios.post(API_URL, form, {
            headers: {
                ...form.getHeaders(),
                'x-rapidapi-key': apiKey,
                'x-rapidapi-host': 'ultra-fast-pdf-to-json-bounding-boxes.p.rapidapi.com'
            },
            maxBodyLength: Infinity,
            maxContentLength: Infinity
        });
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(`API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
        }
        throw error;
    }
}
