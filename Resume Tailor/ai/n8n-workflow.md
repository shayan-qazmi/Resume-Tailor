# n8n AI Workflow Documentation

## Overview
This n8n workflow handles the AI-powered resume tailoring process. It receives webhook data from the backend, processes the resume and job description using OpenAI GPT-4, and updates the database with the tailored resume.

## Workflow Steps

### 1. Webhook Trigger
- **Node Type**: Webhook
- **Method**: POST
- **Path**: `/resume-tailor`
- **Authentication**: None (handled by webhook secret in backend)

**Expected Payload**:
```json
{
  "userId": "user_id_from_mongodb",
  "resumeId": "resume_id_from_mongodb",
  "originalResume": "User's original resume content",
  "jobDescription": "Job description text",
  "jobTitle": "Software Engineer",
  "company": "Google",
  "email": "user@example.com"
}
```

### 2. OpenAI GPT-4 Processing
- **Node Type**: OpenAI
- **Model**: gpt-4
- **Temperature**: 0.7
- **Max Tokens**: 4000

**System Prompt**:
```
You are a professional resume optimization assistant. Your task is to rewrite and optimize a user's resume to match a specific job description while maintaining the user's authentic experience and achievements.

Guidelines:
1. Analyze the job description to identify key requirements, skills, and qualifications
2. Rewrite the resume to highlight relevant experience and skills that match the job
3. Use action verbs and quantifiable achievements
4. Maintain professional formatting with clear sections
5. Ensure the resume is ATS-friendly
6. Keep the tone professional and confident
7. Don't fabricate experience - only optimize what's provided
8. Focus on achievements and impact rather than just responsibilities
9. Use bullet points for better readability
10. Include relevant keywords from the job description naturally

Format the resume with these sections:
- Contact Information
- Professional Summary
- Work Experience
- Skills
- Education
- Certifications (if applicable)

Return only the optimized resume content, no explanations.
```

**User Message Template**:
```
Job Title: {{$json.jobTitle}}
Company: {{$json.company}}
Job Description: {{$json.jobDescription}}

Original Resume: {{$json.originalResume}}

Please optimize this resume for the above job description.
```

### 3. Error Handling
- **Node Type**: IF
- **Condition**: Check if OpenAI response is valid
- **Error Path**: Log error and set status to 'failed'

### 4. Database Update
- **Node Type**: HTTP Request
- **Method**: PUT
- **URL**: `{{$env.API_URL}}/api/resume/{{$json.resumeId}}/status`
- **Headers**: 
  - `Content-Type: application/json`
  - `x-webhook-secret: {{$env.WEBHOOK_SECRET}}`
- **Body**:
```json
{
  "status": "completed",
  "tailoredResume": "{{$json.choices[0].message.content}}"
}
```

### 5. Success Response
- **Node Type**: Respond to Webhook
- **Response Code**: 200
- **Response Body**: `{"status": "success"}`

## Environment Variables

Create these environment variables in your n8n instance:

```env
OPENAI_API_KEY=your_openai_api_key
API_URL=http://localhost:5000
WEBHOOK_SECRET=your_webhook_secret
```

## Error Handling

The workflow includes comprehensive error handling:

1. **OpenAI API Errors**: Catch and log API errors, set status to 'failed'
2. **Database Update Errors**: Retry logic for database updates
3. **Invalid Input**: Validate webhook payload before processing
4. **Timeout Handling**: Set appropriate timeouts for API calls

## Monitoring

Monitor the workflow using:
- n8n execution logs
- Database status updates
- Webhook response times
- OpenAI API usage and costs

## Security Considerations

1. **Webhook Authentication**: Use webhook secret for authentication
2. **API Key Security**: Store OpenAI API key securely
3. **Input Validation**: Validate all webhook inputs
4. **Rate Limiting**: Implement rate limiting if needed
5. **Error Logging**: Log errors without exposing sensitive data

## Deployment

### Local Development
1. Install n8n: `npm install -g n8n`
2. Start n8n: `n8n start`
3. Import the workflow JSON
4. Set environment variables
5. Test with sample data

### Production Deployment
1. Deploy n8n to your preferred platform
2. Set production environment variables
3. Configure webhook URLs
4. Set up monitoring and alerts
5. Test thoroughly before going live

## Workflow JSON

The complete workflow JSON can be exported from n8n and imported into other instances. Contact the development team for the latest workflow configuration.

## Troubleshooting

### Common Issues

1. **Webhook not receiving data**
   - Check webhook URL configuration
   - Verify webhook secret
   - Check network connectivity

2. **OpenAI API errors**
   - Verify API key is valid
   - Check API quota and limits
   - Review input data format

3. **Database update failures**
   - Verify API endpoint is accessible
   - Check webhook secret configuration
   - Review database connection

### Debug Steps

1. Check n8n execution logs
2. Verify webhook payload format
3. Test OpenAI API directly
4. Check database connectivity
5. Review environment variables

## Performance Optimization

1. **Parallel Processing**: Process multiple resumes in parallel
2. **Caching**: Cache common job descriptions
3. **Queue Management**: Implement job queuing for high load
4. **Monitoring**: Set up performance monitoring
5. **Scaling**: Scale n8n instances as needed 