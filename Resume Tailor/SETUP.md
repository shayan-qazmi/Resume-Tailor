# Setup Guide - AI-Powered Resume Tailor

This guide will help you set up the complete AI-Powered Resume Tailor application on your local machine.

## Prerequisites

Before starting, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**
- **MongoDB Atlas** account
- **Supabase** account
- **OpenAI** API key
- **n8n** instance (local or cloud)

## Step 1: Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd ai-powered-resume-tailor

# Install root dependencies
npm install

# Install backend dependencies
cd api
npm install

# Install frontend dependencies
cd ../app
npm install

# Return to root
cd ..
```

## Step 2: Environment Configuration

### 2.1 Create Environment Files

Create the following environment files:

**Root `.env.local`:**
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/resume-tailor?retryWrites=true&w=majority

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# n8n Configuration
N8N_WEBHOOK_URL=http://localhost:5678/webhook/resume-tailor
N8N_WEBHOOK_SECRET=your_webhook_secret

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

**API `.env`:**
```env
# Copy the same variables from root .env.local
MONGODB_URI=your_mongodb_connection_string
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
N8N_WEBHOOK_URL=your_n8n_webhook_url
N8N_WEBHOOK_SECRET=your_webhook_secret
FRONTEND_URL=http://localhost:3000
```

### 2.2 Set Up External Services

#### MongoDB Atlas Setup
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Create a database user with read/write permissions
4. Get your connection string
5. Replace `your_mongodb_connection_string` in your `.env` files

#### Supabase Setup
1. Create a Supabase project
2. Go to Settings > API
3. Copy your Project URL and anon key
4. Replace the Supabase variables in your `.env` files
5. Enable Email Auth in Authentication > Settings

#### OpenAI Setup
1. Create an OpenAI account
2. Generate an API key
3. Replace `your_openai_api_key` in your `.env` files

#### n8n Setup
1. Install n8n globally: `npm install -g n8n`
2. Start n8n: `n8n start`
3. Access n8n at `http://localhost:5678`
4. Import the workflow from `ai/n8n-workflow.md`
5. Set environment variables in n8n
6. Get your webhook URL and secret

## Step 3: Database Setup

### 3.1 MongoDB Collections

The application will automatically create the necessary collections when it first runs. However, you can manually create them:

```javascript
// In MongoDB Atlas or local MongoDB
use resume-tailor

// Collections will be created automatically by Mongoose
```

### 3.2 Verify Database Connection

Test your MongoDB connection by running the backend:

```bash
cd api
npm run dev
```

You should see: `Connected to MongoDB`

## Step 4: Start the Application

### 4.1 Development Mode

From the root directory:

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
npm run dev:api  # Backend on port 5000
npm run dev:app  # Frontend on port 3000
```

### 4.2 Verify All Services

1. **Frontend**: http://localhost:3000
2. **Backend API**: http://localhost:5000
3. **n8n**: http://localhost:5678
4. **API Health Check**: http://localhost:5000/api/health

## Step 5: Test the Application

### 5.1 Authentication Test
1. Go to http://localhost:3000
2. Enter your email address
3. Check your email for the magic link
4. Click the link to authenticate
5. You should be redirected to the dashboard

### 5.2 Resume Tailoring Test
1. Click "Tailor New Resume" on the dashboard
2. Fill in the form with:
   - Job Title: "Software Engineer"
   - Company: "Test Company"
   - Job Description: "We are looking for a software engineer..."
   - Resume: "Your resume content here..."
3. Submit the form
4. Check the dashboard for the new resume entry
5. Monitor n8n for processing status

### 5.3 API Endpoints Test

Test the API endpoints:

```bash
# Health check
curl http://localhost:5000/api/health

# Login (replace with your email)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"your@email.com"}'
```

## Step 6: Production Deployment

### 6.1 Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### 6.2 Backend Deployment

**Option A: Vercel Functions**
1. Create `vercel.json` in the root
2. Configure API routes
3. Deploy to Vercel

**Option B: Dedicated Server**
1. Set up a VPS (DigitalOcean, AWS, etc.)
2. Install Node.js and PM2
3. Deploy the API folder
4. Set up environment variables
5. Configure nginx reverse proxy

### 6.3 Database Deployment

1. Use MongoDB Atlas for production
2. Set up proper security rules
3. Configure backups
4. Monitor performance

### 6.4 n8n Deployment

**Option A: n8n Cloud**
1. Sign up for n8n cloud
2. Import your workflow
3. Set environment variables
4. Update webhook URLs

**Option B: Self-hosted**
1. Deploy n8n to your server
2. Set up SSL certificates
3. Configure environment variables
4. Set up monitoring

## Step 7: Monitoring and Maintenance

### 7.1 Application Monitoring

Set up monitoring for:
- Application errors (Sentry)
- Performance metrics (Vercel Analytics)
- Database performance (MongoDB Atlas)
- API response times

### 7.2 Log Management

Configure logging for:
- Application logs
- Error tracking
- User activity
- AI processing logs

### 7.3 Backup Strategy

Implement backups for:
- Database (MongoDB Atlas)
- User data
- Configuration files
- n8n workflows

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check connection string
   - Verify network access
   - Check credentials

2. **Supabase Authentication Issues**
   - Verify project URL and keys
   - Check email settings
   - Test magic link delivery

3. **n8n Webhook Not Working**
   - Check webhook URL
   - Verify webhook secret
   - Test webhook manually

4. **OpenAI API Errors**
   - Check API key validity
   - Verify account credits
   - Check rate limits

### Debug Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Test MongoDB connection
mongosh "your_connection_string"

# Test API endpoints
curl -X GET http://localhost:5000/api/health

# Check n8n status
curl -X GET http://localhost:5678/healthz
```

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review the documentation
3. Check GitHub issues
4. Contact the development team

## Next Steps

After successful setup:
1. Customize the UI/UX
2. Add additional features
3. Implement analytics
4. Set up CI/CD pipeline
5. Add comprehensive testing
6. Optimize performance

Congratulations! Your AI-Powered Resume Tailor application is now ready to use. 