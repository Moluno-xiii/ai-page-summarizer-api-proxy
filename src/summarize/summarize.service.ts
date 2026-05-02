import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DEFAULT_WPM,
  RESPONSE_TEMPERATURE,
  SUMMARIZER_ENPOINT,
  SUMMARY_SCHEMA,
} from 'src/constants';
import SummarizeBodyDto from './summarize.dto';
import { SummarizedData } from './summarize.types';

@Injectable()
class SummarizeService {
  private readonly apiKey: string;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.getOrThrow<string>('GEMINI_API_KEY');
  }

  async summarizeContent(input: SummarizeBodyDto) {
    const response = await fetch(`${SUMMARIZER_ENPOINT}?key=${this.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text:
                  this.buildPrompt(input.brevity ?? 'standard') + input.content,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: SUMMARY_SCHEMA,
          temperature: RESPONSE_TEMPERATURE,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();

      throw new HttpException(
        errorText.slice(0, 200),
        response.status === 429
          ? HttpStatus.TOO_MANY_REQUESTS
          : HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    const data = (await response.json()) as SummarizedData;
    const summarizedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!summarizedText) {
      throw new HttpException(
        'Article could not be summarized',
        HttpStatus.EXPECTATION_FAILED,
      );
    }
    const parsedData = this.parseJson(summarizedText);
    return { success: true, data: parsedData };
  }

  private parseJson(input: string): object {
    try {
      return JSON.parse(input) as object;
    } catch {
      throw new HttpException('Failed to summarize', HttpStatus.BAD_GATEWAY);
    }
  }

  private buildPrompt(brevity: string): string {
    const isBrief = brevity === 'brief';
    const bulletsRule = isBrief
      ? 'bullets: exactly 3 short bullet points capturing the most important points'
      : 'bullets: 4-6 short bullet points capturing the key arguments';
    const insightsRule = isBrief
      ? 'insights: exactly 1 non-obvious takeaway'
      : 'insights: 2-4 non-obvious takeaways or implications';
    return `You are a concise article summarizer. Given the article below, produce:
  - ${bulletsRule}
  - ${insightsRule}
  - readingTimeMinutes: estimated reading time at ${DEFAULT_WPM} words/minute, rounded to the nearest minute
  - keySentences: 4-6 verbatim sentences from the article that capture the most important points (copy exactly, these will be highlighted in-page)

  Respond as JSON only.

  Article:
  `;
  }
}

export default SummarizeService;
