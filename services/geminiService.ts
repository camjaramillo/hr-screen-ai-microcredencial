import { GoogleGenAI, Type } from "@google/genai";
import { CandidateResult, JobRequirements, AIRecommendations } from "../types";

// Initialize client - API Key is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCandidate = async (
  cvText: string,
  fileName: string,
  reqs: JobRequirements
): Promise<CandidateResult> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are an expert HR Recruiter. Analyze the following CV text against the job requirements provided.
    
    JOB REQUIREMENTS:
    - Title: ${reqs.title}
    - Required Skills: ${reqs.requiredSkills}
    - Nice-to-have Skills: ${reqs.niceToHaveSkills}
    - Min Years of Experience: ${reqs.minExperience}
    - Min Education Level: ${reqs.minEducation}
    - Language: ${reqs.language || "N/A"}
    
    CV TEXT:
    ${cvText.substring(0, 15000)} 

    INSTRUCTIONS:
    1. Extract candidate details (Name, Email, Role, Exp, Education, Skills).
    2. Calculate years of experience.
    3. Compare against requirements.
    4. Calculate a Match Score (0-100).
       - Penalty heavily if Min Experience or Min Education is not met.
       - Boost score for matching Required Skills.
       - Bonus for Nice-to-have skills.
    5. Determine Decision: "Interview" OR "No Interview".
       - RULE: If min experience or min education is clearly NOT met, Decision MUST be "No Interview".
       - RULE: If Match Score < 65, Decision is "No Interview".
    6. Provide a short reason.
    
    Return JSON only conforming to the schema.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          currentRole: { type: Type.STRING },
          totalExperience: { type: Type.NUMBER, description: "Total years of experience as a number" },
          relevantExperience: { type: Type.NUMBER },
          skillsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          educationLevel: { type: Type.STRING },
          languages: { type: Type.ARRAY, items: { type: Type.STRING } },
          matchScore: { type: Type.NUMBER },
          decision: { type: Type.STRING, enum: ["Interview", "No Interview"] },
          reason: { type: Type.STRING },
        },
        required: ["name", "matchScore", "decision", "reason", "totalExperience"],
      },
    },
  });

  const result = JSON.parse(response.text || "{}");

  return {
    id: Math.random().toString(36).substring(7),
    fileName,
    name: result.name || "Unknown Candidate",
    email: result.email || "N/A",
    phone: result.phone || "N/A",
    currentRole: result.currentRole || "N/A",
    totalExperience: result.totalExperience || 0,
    relevantExperience: result.relevantExperience || 0,
    skillsFound: result.skillsFound || [],
    missingSkills: result.missingSkills || [],
    educationLevel: result.educationLevel || "Unknown",
    languages: result.languages || [],
    matchScore: result.matchScore || 0,
    decision: result.decision as "Interview" | "No Interview",
    reason: result.reason || "No reason provided",
  };
};

export const generateStrategicRecommendations = async (
  results: CandidateResult[],
  reqs: JobRequirements
): Promise<AIRecommendations> => {
  const modelId = "gemini-2.5-flash";

  // Summarize data for the prompt
  const summaryData = results.map(r => ({
    score: r.matchScore,
    missing: r.missingSkills,
    exp: r.totalExperience,
    decision: r.decision
  }));

  const prompt = `
    Analyze these aggregated recruitment results for the role of "${reqs.title}".
    Total Candidates: ${results.length}.
    Data: ${JSON.stringify(summaryData).substring(0, 10000)}

    Generate 3 strategic, actionable recommendations for the recruiter to improve the hiring process.
    Focus on market reality vs requirements, common skill gaps, or sourcing strategy.
    Keep them professional and concise.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rec1: { type: Type.STRING },
          rec2: { type: Type.STRING },
          rec3: { type: Type.STRING },
        },
      },
    },
  });

  return JSON.parse(response.text || `{"rec1": "Review requirements.", "rec2": "Check salary benchmarks.", "rec3": "Expand sourcing."}`);
};
