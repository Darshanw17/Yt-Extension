const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());


app.get('/api/lyrics', async (req, res) => {
    try {
        const { artist, title } = req.query;
        
        if (!artist || !title) {
            return res.status(400).json({ error: 'Artist and title are required' });
        }

     
        const searchResponse = await axios.get(`https://api.genius.com/search`, {
            headers: {
                'Authorization': `Bearer ${process.env.GENIUS_ACCESS_TOKEN}`
            },
            params: {
                q: `${artist} ${title}`
            }
        });

        const firstHit = searchResponse.data.response.hits[0];
        if (!firstHit) {
            return res.status(404).json({ error: 'No lyrics found' });
        }

        const songId = firstHit.result.id;
        const songResponse = await axios.get(`https://api.genius.com/songs/${songId}`, {
            headers: {
                'Authorization': `Bearer ${process.env.GENIUS_ACCESS_TOKEN}`
            }
        });

        res.json({
            title: songResponse.data.response.song.title,
            url: songResponse.data.response.song.url,
            lyricsUrl: firstHit.result.url
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to fetch lyrics' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});