const Anthropic = require('@anthropic-ai/sdk');

class VibePadError extends Error {
  constructor(message) {
    super(message);
    this.name = 'VibePadError';
  }
}

async function vibepad(str, len, padChar = ' ') {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new VibePadError('ANTHROPIC_API_KEY environment variable is required');
  }

  if (typeof str !== 'string') {
    throw new VibePadError('First argument must be a string');
  }

  if (typeof len !== 'number' || len < 0) {
    throw new VibePadError('Length must be a non-negative number');
  }

  if (typeof padChar !== 'string' || padChar.length !== 1) {
    throw new VibePadError('Pad character must be a single character string');
  }

  // If already long enough, return as-is
  if (str.length >= len) {
    return str;
  }

  const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 100,
      temperature: 0,
      messages: [{
        role: 'user',
        content: `Left-pad the string "${str}" to length ${len} using the character "${padChar}". Return ONLY the padded string, no explanation.`
      }]
    });

    const result = response.content[0].text.trim();
    
    // Validate the result
    if (result.length !== len || !result.endsWith(str)) {
      throw new VibePadError('AI returned invalid result');
    }

    return result;
  } catch (error) {
    if (error instanceof VibePadError) {
      throw error;
    }
    throw new VibePadError(`Anthropic API error: ${error.message}`);
  }
}

module.exports = vibepad;
module.exports.VibePadError = VibePadError;
