import express from 'express';
import axios from 'axios';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/text-to-image', auth, async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ message: 'Prompt required' });

  try {
    // Public models you can try: "black-forest-labs/FLUX.1-dev", "stabilityai/stable-diffusion-2"
    const modelId = 'black-forest-labs/FLUX.1-dev';
    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${modelId}`,
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_TOKEN}`,
          Accept: 'image/png'
        },
        responseType: 'arraybuffer'
      }
    );

    const b64 = Buffer.from(response.data, 'binary').toString('base64');
    res.json({ imageBase64: `data:image/png;base64,${b64}` });
  } catch (e) {
    const msg = e?.response?.data?.error || e.message;
    res.status(500).json({ message: `HF generation failed: ${msg}` });
  }
});

export default router;
