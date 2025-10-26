# Behance API Integration Setup

This portfolio is configured to automatically fetch and display YOUR projects from:
**https://www.behance.net/promodsubasinghe/projects**

It will NOT show random projects - only projects from your Behance profile.

## Getting Your Behance API Key

1. **Register for API Access**
   - Visit: https://www.behance.net/dev/register
   - Sign in with your Adobe/Behance account
   - Fill out the application form
   - Accept the API Terms of Service

2. **Get Your API Key**
   - After approval, you'll receive an API key
   - Copy this key for the next step

## Configure the Portfolio

1. **Open the BehanceProjects Component**
   - Navigate to: `/components/BehanceProjects.tsx`
   
2. **Add Your API Key**
   - Find this line (around line 29):
   ```typescript
   const apiKey = 'YOUR_BEHANCE_API_KEY';
   ```
   
   - Replace `'YOUR_BEHANCE_API_KEY'` with your actual API key:
   ```typescript
   const apiKey = 'abc123yourapikey456';
   ```

3. **Verify Your Username**
   - Make sure the username is correct (line 30):
   ```typescript
   const username = 'promodsubasinghe';
   ```

## How It Works

- The component automatically fetches your 6 most recent projects
- Projects are fetched when the page loads
- Each project displays:
  - Cover image
  - Project title
  - Categories/fields
  - Stats (appreciations and views)
  - Direct link to the Behance project

## Demo Mode

When no API key is configured, the component will display sample projects with placeholder images. Once you add your API key, it will automatically switch to showing your real Behance projects.

## API Rate Limits

- Behance API has rate limits (typically 150 requests per hour per IP)
- The portfolio fetches projects once per page load
- Consider implementing caching if you expect high traffic

## Customization

You can customize the number of projects displayed by changing the `per_page` parameter in `/components/BehanceProjects.tsx`:

```typescript
const response = await fetch(
  `https://api.behance.net/v2/users/${username}/projects?api_key=${apiKey}&per_page=6`
);
```

Change `per_page=6` to any number between 1-12 to show more or fewer projects.

## Troubleshooting

**Projects not loading?**
- Check that your API key is correct
- Verify your Behance username is spelled correctly
- Check browser console for error messages
- Ensure your Behance profile is public

**Need Help?**
- Behance API Documentation: https://www.behance.net/dev/api/endpoints/
- Adobe Developer Support: https://developer.adobe.com/
