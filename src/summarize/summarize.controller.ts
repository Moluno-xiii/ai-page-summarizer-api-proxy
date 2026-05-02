import { Body, Controller, Post } from '@nestjs/common';
import SummarizeService from './summarize.service';
import SummarizeBodyDto from './summarize.dto';

@Controller('summarize')
class SummarizeController {
  constructor(private readonly summarizeService: SummarizeService) {}

  @Post('/')
  summarize(@Body() body: SummarizeBodyDto) {
    return this.summarizeService.summarizeContent(body);
  }
}

export default SummarizeController;
