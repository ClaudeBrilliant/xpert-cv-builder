import OpenAI from 'openai';

// Check if OpenAI API key is configured
if (!process.env.OPENAI_API_KEY) {
  console.warn('WARNING: OPENAI_API_KEY is not set in environment variables. AI features will not work.');
}

// Initialize OpenAI client
let openai = null;
try {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
} catch (error) {
  console.error('Error initializing OpenAI client:', error);
}

// Generate complete resume from minimal input
export const generateResume = async (req, res) => {
  try {
    // Check if OpenAI is configured
    if (!openai || !process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        message: 'AI service is not configured. Please set OPENAI_API_KEY in environment variables.',
        error: 'OPENAI_API_KEY not found',
      });
    }

    const { jobTitle, yearsOfExperience, keySkills, industry } = req.body;

    if (!jobTitle || !yearsOfExperience) {
      return res.status(400).json({
        message: 'Job title and years of experience are required',
      });
    }

    const prompt = `You are an expert resume builder. Generate a professional resume for a ${jobTitle} with ${yearsOfExperience} years of experience${industry ? ` in the ${industry} industry` : ''}${keySkills ? ` with skills in ${keySkills}` : ''}.

Generate a complete resume with the following structure:
1. Professional Summary (2-3 sentences highlighting key achievements and expertise)
2. Work Experience (${Math.max(2, Math.floor(yearsOfExperience / 2))} positions with realistic company names, roles, dates, and bullet points describing achievements)
3. Education (relevant degree and institution)
4. Skills (comprehensive list including technical and soft skills relevant to ${jobTitle})
5. Optional: Projects, Certifications, or Languages if relevant

Format the response as JSON with this exact structure:
{
  "summary": "professional summary text",
  "workExperience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "startDate": "MMM YYYY",
      "endDate": "MMM YYYY or Present",
      "description": "bullet point achievements, one per line starting with •"
    }
  ],
  "education": [
    {
      "degree": "Degree Name",
      "institution": "University Name",
      "startDate": "YYYY",
      "endDate": "YYYY"
    }
  ],
  "skills": ["skill1", "skill2", "skill3"],
  "projects": [
    {
      "title": "Project Title",
      "description": "Project description"
    }
  ]
}

Make it realistic, professional, and tailored to the ${jobTitle} role.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume builder. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    let generatedContent;
    try {
      generatedContent = JSON.parse(completion.choices[0].message.content);
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      console.error('Raw response:', completion.choices[0].message.content);
      return res.status(500).json({
        message: 'Failed to parse AI response',
        error: 'Invalid JSON response from AI service',
      });
    }

    res.status(200).json({
      success: true,
      data: generatedContent,
    });
  } catch (error) {
    console.error('Error in generateResume:', error);
    
    // Handle specific OpenAI API errors
    if (error.status === 401) {
      return res.status(401).json({
        message: 'Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.',
        error: 'Authentication failed',
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        message: 'OpenAI API rate limit exceeded. Please try again later.',
        error: 'Rate limit exceeded',
      });
    }

    res.status(500).json({
      message: 'Failed to generate resume',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV !== 'production' ? error.stack : undefined,
    });
  }
};

// Enhance existing resume content
export const enhanceContent = async (req, res) => {
  try {
    // Check if OpenAI is configured
    if (!openai || !process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        message: 'AI service is not configured. Please set OPENAI_API_KEY in environment variables.',
        error: 'OPENAI_API_KEY not found',
      });
    }

    const { content, contentType, context } = req.body;

    if (!content || !contentType) {
      return res.status(400).json({
        message: 'Content and content type are required',
      });
    }

    const enhancementPrompts = {
      summary: `Improve this professional summary to be more compelling, impactful, and ATS-friendly. Make it concise (2-3 sentences) and highlight key achievements and value proposition:\n\n${content}`,
      experience: `Enhance this work experience description to be more professional, achievement-oriented, and impactful. Use action verbs and quantify results where possible. Format as bullet points:\n\n${content}`,
      education: `Improve this education section to be more professional and clear:\n\n${content}`,
      skills: `Suggest additional relevant skills and organize this skills list for a professional resume:\n\n${content}`,
      general: `Improve and enhance this resume content to be more professional, clear, and impactful:\n\n${content}`,
    };

    const prompt = enhancementPrompts[contentType] || enhancementPrompts.general;

    if (context) {
      prompt += `\n\nContext: ${context}`;
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer. Provide enhanced, professional content that is clear, concise, and impactful.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const enhancedContent = completion.choices[0].message.content.trim();

    res.status(200).json({
      success: true,
      enhancedContent,
    });
  } catch (error) {
    console.error('Error in enhanceContent:', error);
    
    // Handle specific OpenAI API errors
    if (error.status === 401) {
      return res.status(401).json({
        message: 'Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.',
        error: 'Authentication failed',
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        message: 'OpenAI API rate limit exceeded. Please try again later.',
        error: 'Rate limit exceeded',
      });
    }

    res.status(500).json({
      message: 'Failed to enhance content',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV !== 'production' ? error.stack : undefined,
    });
  }
};

// Get AI suggestions for resume improvement
export const getSuggestions = async (req, res) => {
  try {
    // Check if OpenAI is configured
    if (!openai || !process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        message: 'AI service is not configured. Please set OPENAI_API_KEY in environment variables.',
        error: 'OPENAI_API_KEY not found',
      });
    }

    const { resumeData } = req.body;

    if (!resumeData) {
      return res.status(400).json({
        message: 'Resume data is required',
      });
    }

    const prompt = `Analyze this resume and provide specific, actionable suggestions for improvement. Focus on:
1. Content quality and impact
2. Missing sections or information
3. Keyword optimization for ATS
4. Formatting and structure recommendations
5. Skills that could be added

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Provide suggestions as a JSON array with this structure:
{
  "suggestions": [
    {
      "category": "Content Quality | Missing Information | ATS Optimization | Skills",
      "priority": "High | Medium | Low",
      "suggestion": "specific actionable suggestion",
      "section": "summary | experience | education | skills | other"
    }
  ],
  "overallScore": "number between 0-100",
  "summary": "brief overall assessment"
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume reviewer. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    let suggestions;
    try {
      suggestions = JSON.parse(completion.choices[0].message.content);
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      return res.status(500).json({
        message: 'Failed to parse AI response',
        error: 'Invalid JSON response from AI service',
      });
    }

    res.status(200).json({
      success: true,
      data: suggestions,
    });
  } catch (error) {
    console.error('Error in getSuggestions:', error);
    
    if (error.status === 401) {
      return res.status(401).json({
        message: 'Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.',
        error: 'Authentication failed',
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        message: 'OpenAI API rate limit exceeded. Please try again later.',
        error: 'Rate limit exceeded',
      });
    }

    res.status(500).json({
      message: 'Failed to get suggestions',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV !== 'production' ? error.stack : undefined,
    });
  }
};

// Auto-fill resume from basic information
export const autoFillResume = async (req, res) => {
  try {
    // Check if OpenAI is configured
    if (!openai || !process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        message: 'AI service is not configured. Please set OPENAI_API_KEY in environment variables.',
        error: 'OPENAI_API_KEY not found',
      });
    }

    const { fullName, email, jobTitle, yearsOfExperience, currentCompany, keySkills } = req.body;

    if (!fullName || !jobTitle) {
      return res.status(400).json({
        message: 'Full name and job title are required',
      });
    }

    const prompt = `Generate a professional resume auto-fill for:
- Name: ${fullName}
- Email: ${email || 'not provided'}
- Job Title: ${jobTitle}
- Years of Experience: ${yearsOfExperience || 'not specified'}
- Current Company: ${currentCompany || 'not specified'}
- Key Skills: ${keySkills || 'not specified'}

Generate realistic and professional content including:
1. Professional summary tailored to ${jobTitle}
2. Work experience entries (${yearsOfExperience ? Math.max(2, Math.floor(yearsOfExperience / 2)) : 2} positions)
3. Relevant education
4. Comprehensive skills list
5. Optional projects if relevant

Return as JSON with this structure:
{
  "summary": "professional summary",
  "workExperience": [{"company": "...", "role": "...", "startDate": "...", "endDate": "...", "description": "..."}],
  "education": [{"degree": "...", "institution": "...", "startDate": "...", "endDate": "..."}],
  "skills": ["skill1", "skill2"],
  "projects": [{"title": "...", "description": "..."}]
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume builder. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    let autoFillData;
    try {
      autoFillData = JSON.parse(completion.choices[0].message.content);
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError);
      return res.status(500).json({
        message: 'Failed to parse AI response',
        error: 'Invalid JSON response from AI service',
      });
    }

    res.status(200).json({
      success: true,
      data: autoFillData,
    });
  } catch (error) {
    console.error('Error in autoFillResume:', error);
    
    if (error.status === 401) {
      return res.status(401).json({
        message: 'Invalid OpenAI API key. Please check your OPENAI_API_KEY environment variable.',
        error: 'Authentication failed',
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({
        message: 'OpenAI API rate limit exceeded. Please try again later.',
        error: 'Rate limit exceeded',
      });
    }

    res.status(500).json({
      message: 'Failed to auto-fill resume',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV !== 'production' ? error.stack : undefined,
    });
  }
};

