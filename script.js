// DOM Elements
const form = document.getElementById('iflowForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoader = submitBtn.querySelector('.btn-loader');
const messageDiv = document.getElementById('message');

// Show message
function showMessage(text, type = 'info') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

// Hide message
function hideMessage() {
    messageDiv.style.display = 'none';
}

// Loading state
function setLoading(isLoading) {
    if (isLoading) {
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';
    } else {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Form submit
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();

    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;
    const unitCode = document.getElementById('unitCode').value;

    if (!fromDate || !toDate || !unitCode) {
        showMessage('All fields are required', 'error');
        return;
    }

    try {
        setLoading(true);

        const response = await fetch('/api/trigger', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                fromDate,
                toDate,
                unitCode
            })
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('Success! iFlow triggered successfully.', 'success');
        } else {
            showMessage(result.message || 'Error triggering iFlow', 'error');
        }

    } catch (err) {
        showMessage('Unexpected error occurred', 'error');
        console.error(err);
    } finally {
        setLoading(false);
    }
});