# NAVAN - SAP CPI iFlow Trigger Website

A simple web application that allows users to trigger a SAP CPI iFlow with dynamic parameters (fromDate, toDate, unitCode) without requiring SAP CPI access.

## Features

- Clean, modern user interface
- Form validation for date inputs and unit code
- OAuth2 authentication with SAP CPI
- Real-time feedback with loading indicators
- Success/error message display
- Responsive design (works on desktop and mobile)

## Files Structure

```
.
├── index.html      # Main HTML file with form
├── styles.css      # Styling for the application
├── script.js       # JavaScript logic for OAuth and API calls
├── vercel.json     # Vercel deployment configuration
├── package.json    # Package configuration
└── README.md       # This file
```

## Deployment to Vercel

### Prerequisites

1. A GitHub account (or GitLab/Bitbucket)
2. A Vercel account (free tier is sufficient)
3. Git installed on your local machine

### Step-by-Step Deployment

1. **Create a GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NAVAN iFlow Trigger Website"
   git branch -M main
   git remote add origin https://github.com/yourusername/navan-iflow-trigger.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the project settings
   - Click "Deploy"

3. **Get Your Application URL**
   - After deployment, Vercel will provide you with a URL like: `https://your-project-name.vercel.app`
   - This URL can be shared with your client
   - The client can bookmark this URL for easy access

### Alternative: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts to deploy
```

## Usage

1. Open the application URL in a web browser
2. Enter the following parameters:
   - **From Date**: Start date in YYYY-MM-DD format
   - **To Date**: End date in YYYY-MM-DD format
   - **Unit Code**: The unit code value
3. Click the "Submit" button
4. Wait for the response (success or error message will be displayed)

## Configuration

The application is configured with the following endpoints and credentials (stored in `script.js`):

- **OAuth Endpoint**: `https://pharma-is-test-b6o7gaii.authentication.eu10-002.hana.ondemand.com/oauth/token`
- **iFlow Endpoint**: `https://pharma-is-test-b6o7gaii.it-cpi024-rt.cfapps.eu10-002.hana.ondemand.com/http/testnavanflow`
- **Client ID**: Configured in script.js
- **Client Secret**: Configured in script.js

### Updating Configuration

To update the configuration, edit the `CONFIG` object in `script.js`:

```javascript
const CONFIG = {
    oauthEndpoint: 'your-oauth-endpoint',
    iflowEndpoint: 'your-iflow-endpoint',
    clientId: 'your-client-id',
    clientSecret: 'your-client-secret'
};
```

## Security Considerations

⚠️ **Important**: The current implementation stores OAuth credentials (clientId and clientSecret) in the frontend JavaScript code. This means:

- Credentials are visible in the browser's developer tools
- Anyone with access to the code can see the credentials
- This is acceptable for internal/test environments but not recommended for production

### For Production Use

Consider one of these approaches:

1. **Use Environment Variables** (Vercel supports this):
   - Store credentials as environment variables in Vercel
   - Use Vercel's serverless functions to handle authentication
   - Keep credentials server-side only

2. **Backend Proxy**:
   - Create a backend API that handles OAuth and iFlow calls
   - Frontend calls your backend, backend calls SAP CPI
   - Credentials stay on the server

## Troubleshooting

### CORS Errors

If you encounter CORS (Cross-Origin Resource Sharing) errors:

1. The SAP CPI iFlow endpoint needs to allow requests from your Vercel domain
2. Configure CORS settings in SAP CPI to allow your Vercel URL
3. Add your domain to the allowed origins in SAP CPI

### Authentication Errors

- Verify that the clientId and clientSecret are correct
- Check that the OAuth endpoint URL is correct
- Ensure the credentials have the necessary permissions

### Date Format Issues

- The application uses HTML5 date input, which provides YYYY-MM-DD format
- Ensure your SAP CPI iFlow expects dates in this format

## Support

For issues or questions, please contact the development team.

## License

MIT License - feel free to use and modify as needed.
