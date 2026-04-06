# 🔑 NewsAPI Setup Guide

## Getting Your Free NewsAPI Key

The NewsPepar app uses NewsAPI.org to fetch real news articles. Follow these steps to get your free API key:

### Step 1: Visit NewsAPI
Go to: **https://newsapi.org/**

### Step 2: Sign Up for Free
1. Click on **"Get API Key"** button (top right)
2. Fill in your details:
   - First Name
   - Email Address
   - Password
3. Click **"Submit"**

### Step 3: Get Your API Key
1. After signing up, you'll be redirected to your dashboard
2. Your API key will be displayed immediately
3. Copy the API key (it looks like: `1234567890abcdef1234567890abcdef`)

### Step 4: Add to Your .env File
1. Open `backend/.env` file in your project
2. Find the line: `NEWS_API_KEY=`
3. Paste your key after the equals sign:
   ```
   NEWS_API_KEY=your_actual_api_key_here
   ```
4. Save the file

### Step 5: Restart Backend
After adding the key, restart your Flask backend:
```bash
# Stop the current backend (Ctrl+C)
# Then restart it
cd backend
python server.py
```

## Free Tier Limits

The free NewsAPI plan includes:
- ✅ **100 requests per day**
- ✅ **Access to 80,000+ news sources**
- ✅ **7 days of historical data**
- ✅ **Perfect for development & testing**

## Important Notes

⚠️ **Security:**
- Never commit your API key to GitHub
- The `.env` file is already in `.gitignore`
- Keep your API key private

💡 **Troubleshooting:**
- If you see "API key missing" errors, check the `.env` file
- Make sure there are no spaces around the `=` sign
- Restart the backend after adding the key

📈 **Upgrading:**
- If you need more than 100 requests/day, check NewsAPI's paid plans
- For production apps, consider upgrading to their Business plan

## Example .env File

```bash
# Flask Configuration
SECRET_KEY=newspepar-super-secret-key-2026-change-in-production
JWT_SECRET_KEY=jwt-secret-newspepar-2026-keep-this-safe

# Database
MONGO_URI=mongodb://localhost:27017/newspepar

# NewsAPI Configuration
NEWS_API_KEY=1234567890abcdef1234567890abcdef  # ← Your key here

# Email Configuration (Optional - for future features)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
```

## Testing Your API Key

Once you've added the key, test it by:

1. **Open your browser**
2. **Go to:** http://localhost:5000/api/news?topic=technology
3. **You should see real news articles** (not dummy data)

If you see real articles with images and descriptions, congratulations! 🎉 Your NewsAPI is working perfectly.

## Need Help?

- NewsAPI Documentation: https://newsapi.org/docs
- NewsAPI Support: support@newsapi.org
- Check your daily usage: https://newsapi.org/account

---

**Happy Coding!** 🚀
Built with ❤️ by NewsPepar Team
