class AIService {
  constructor() {
    this.openai = null
    if (process.env.OPENAI_API_KEY) {
      import('openai').then(({ default: OpenAI }) => {
        this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
      })
    }
  }

  async askQuestion(question, context) {
    if (!this.openai) {
      return "AI service is not configured. Please set your OPENAI_API_KEY."
    }

    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful DSA tutor. Provide clear, concise explanations.',
        },
        {
          role: 'user',
          content: `Context: ${context}\n\nQuestion: ${question}`,
        },
      ],
      max_tokens: 500,
    })

    return response.choices[0].message.content
  }

  async explainTopic(topic) {
    if (!this.openai) {
      return "AI service is not configured. Please set your OPENAI_API_KEY."
    }

    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful DSA tutor. Explain concepts clearly with examples.',
        },
        {
          role: 'user',
          content: `Explain the following DSA topic in depth: ${topic}`,
        },
      ],
      max_tokens: 1000,
    })

    return response.choices[0].message.content
  }

  async reviewCode(code, language) {
    if (!this.openai) {
      return "AI service is not configured. Please set your OPENAI_API_KEY."
    }

    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a code reviewer specializing in algorithms and data structures.',
        },
        {
          role: 'user',
          content: `Review this ${language} code for correctness, efficiency, and style:\n\n${code}`,
        },
      ],
      max_tokens: 800,
    })

    return response.choices[0].message.content
  }
}

export default new AIService()
