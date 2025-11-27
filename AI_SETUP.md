# AI CV Smart Builder - Setup Guide

## Overview
This CV builder now includes AI-powered features to help users create, enhance, and optimize their resumes automatically.

## AI Features

### 1. **AI Resume Generation**
   - Generate complete professional resumes from minimal input (job title, years of experience)
   - Creates realistic work experience, education, skills, and projects
   - Tailored to specific job titles and industries

### 2. **Content Enhancement**
   - Improve existing resume content to be more professional and impactful
   - ATS-friendly optimization
   - Action-oriented language with quantified achievements
   - Available for: Summary, Work Experience, Education, Skills

### 3. **Auto-Fill Resume**
   - Auto-populate resume sections based on basic information
   - Quick start option for users with minimal input
   - Generates realistic content matching the user's profile

### 4. **AI Suggestions** (Available via API)
   - Resume analysis and improvement suggestions
   - ATS optimization recommendations
   - Missing information detection
   - Skills recommendations

## Setup Instructions

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

3. **Get OpenAI API Key**
   - Sign up at [OpenAI Platform](https://platform.openai.com/)
   - Navigate to API Keys section
   - Create a new API key
   - Copy and paste it into your `.env` file

4. **Start the Backend Server**
   ```bash
   npm start
   ```

### Frontend Setup

1. **Install Dependencies** (if not already done)
   ```bash
   cd frontend
   npm install
   ```

2. **Start the Frontend**
   ```bash
   npm run dev
   ```

## API Endpoints

### POST `/api/ai/generate`
Generate a complete resume from minimal input.

**Request Body:**
```json
{
  "jobTitle": "Software Engineer",
  "yearsOfExperience": "5",
  "keySkills": "JavaScript, React, Node.js",
  "industry": "Technology"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": "...",
    "workExperience": [...],
    "education": [...],
    "skills": [...],
    "projects": [...]
  }
}
```

### POST `/api/ai/enhance`
Enhance existing resume content.

**Request Body:**
```json
{
  "content": "Current content to enhance",
  "contentType": "summary|experience|education|skills|general",
  "context": "Optional context information"
}
```

**Response:**
```json
{
  "success": true,
  "enhancedContent": "Enhanced content..."
}
```

### POST `/api/ai/autofill`
Auto-fill resume from basic information.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "jobTitle": "Software Engineer",
  "yearsOfExperience": "5",
  "currentCompany": "Tech Corp",
  "keySkills": "JavaScript, React"
}
```

### POST `/api/ai/suggestions`
Get AI-powered suggestions for resume improvement.

**Request Body:**
```json
{
  "resumeData": {
    "profileInfo": {...},
    "workExperience": [...],
    "education": [...],
    "skills": [...]
  }
}
```

## Usage in Frontend

### AI Assistant Component
The `AIAssistant` component is integrated into both `CreateResumeForm` and `EditResume` components.

**Features:**
- **Enhance Mode**: Improve existing content
- **Generate Mode**: Create complete resume from scratch
- **Auto-Fill Mode**: Quick auto-population

**Usage Example:**
```jsx
<AIAssistant 
  onContentGenerated={(content) => handleAIContent(content, 'summary')}
  currentContent={formData.summary}
  contentType="summary"
  context="Additional context"
/>
```

## Cost Considerations

- The AI features use OpenAI's GPT-4o-mini model (cost-effective)
- Each API call consumes tokens based on input/output size
- Monitor your OpenAI usage dashboard for costs
- Consider implementing rate limiting for production use

## Troubleshooting

### Error: "OPENAI_API_KEY is not defined"
- Ensure your `.env` file exists in the backend directory
- Verify the API key is correctly set in the `.env` file
- Restart the backend server after adding the API key

### Error: "Failed to generate resume"
- Check your OpenAI API key is valid
- Verify you have sufficient API credits
- Check the backend console for detailed error messages

### AI responses are slow
- This is normal - AI generation takes a few seconds
- Consider adding loading states (already implemented)
- For production, consider implementing caching

## Security Notes

- Never commit your `.env` file to version control
- Keep your OpenAI API key secure
- Consider implementing rate limiting in production
- Add user authentication checks (already implemented)

## Future Enhancements

- Resume analysis and scoring
- Job-specific keyword optimization
- Multi-language support
- Resume comparison with job descriptions
- ATS compatibility checker

