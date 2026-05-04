export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

function generateSuggestion(tags) {
  const normalized = tags.map((tag) => tag.toLowerCase());

  if (normalized.some((tag) => tag.includes('jeans'))) {
    return 'Pair with crop top + oxidised jewelry';
  }
  if (normalized.some((tag) => tag.includes('dress'))) {
    return 'Add denim jacket + boots';
  }
  if (normalized.some((tag) => tag.includes('shirt'))) {
    return 'Try layering with ethnic jacket';
  }

  return 'Add Indo-western accessories';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { image } = req.body || {};

    if (!image || typeof image !== 'string') {
      return res.status(400).json({ error: 'Base64 image is required' });
    }

    const clarifaiApiKey = process.env.CLARIFAI_API_KEY;
    if (!clarifaiApiKey) {
      return res.status(500).json({ error: 'Missing CLARIFAI_API_KEY in environment' });
    }

    // Accept both data URL and raw base64 input.
    const pureBase64 = image.includes(',') ? image.split(',')[1] : image;

    const clarifaiResponse = await fetch(
      'https://api.clarifai.com/v2/models/general-image-recognition/outputs',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${clarifaiApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: [
            {
              data: {
                image: {
                  base64: pureBase64,
                },
              },
            },
          ],
        }),
      }
    );

    if (!clarifaiResponse.ok) {
      const errorText = await clarifaiResponse.text();
      return res.status(clarifaiResponse.status).json({
        error: 'Clarifai request failed',
        details: errorText,
      });
    }

    const clarifaiData = await clarifaiResponse.json();
    const concepts = clarifaiData?.outputs?.[0]?.data?.concepts || [];
    const tags = concepts.map((item) => item.name).filter(Boolean);
    const suggestion = generateSuggestion(tags);

    return res.status(200).json({ tags, suggestion });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    return res.status(500).json({ error: message });
  }
}
