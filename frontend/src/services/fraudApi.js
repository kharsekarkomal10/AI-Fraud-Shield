const API_URL =
    import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api/fraud';


// Analyze Text Message

export const analyzeTextMessage = async (
    message,
    language
) => {

    const response = await fetch(
        `${API_URL}/analyze`,
        {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                message,
                language
            })

        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {

        throw new Error(
            data.message || 'Unable to analyze message'
        );

    }

    return data;

};


// Analyze Screenshot Directly

export const analyzeScreenshot = async (
    image,
    language
) => {

    const formData = new FormData();

    formData.append('image', image);

    formData.append('language', language);

    const response = await fetch(
        `${API_URL}/analyze-image`,
        {

            method: 'POST',

            body: formData

        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {

        throw new Error(
            data.message || 'Unable to analyze screenshot'
        );

    }

    return data;

};