const submitContact = async (formData) => {
    try {
        const response = await fetch('https://developer-portfolio-backend-d0av.onrender.com/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;

    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Unable to connect to server. Please try again later.');
        }

        throw error;
    }
};

export default submitContact;