# OpenAI API Setup Guide

## Step 1: Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to "API Keys" in the left sidebar
4. Click "Create new secret key"
5. Give it a name (e.g., "Mental Health Tracker")
6. Copy the generated API key (it starts with `sk-`)

## Step 2: Configure Environment Variables

1. Create a `.env.local` file in your project root (if it doesn't exist)
2. Add your OpenAI API key:

```bash
OPENAI_API_KEY=sk-your-actual-api-key-here
```

## Step 3: Restart the Development Server

After adding the API key, restart your development server:

```bash
npm run dev
```

## Step 4: Test the Chat

1. Open your application at http://localhost:3001
2. Navigate to the dashboard
3. Click the chat button (purple floating button)
4. Try sending a message like "How can I manage stress?"

## Fallback Mode

If you don't want to set up OpenAI right now, the chat will work in "fallback mode" with pre-written responses for common mental health questions. The responses are still helpful and supportive!

## Troubleshooting

- **API key not working**: Make sure you copied the entire key including the `sk-` prefix
- **Rate limits**: Free OpenAI accounts have usage limits. Consider upgrading if you hit limits
- **Environment not loading**: Make sure the `.env.local` file is in the project root and restart the server

## Security Note

Never commit your `.env.local` file to version control. It's already in `.gitignore` to prevent this. 