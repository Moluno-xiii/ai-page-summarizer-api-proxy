import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

class SummarizeBodyDto {
  @MaxLength(50_000)
  @IsString()
  @IsNotEmpty()
  content!: string;

  @IsOptional()
  @IsString()
  brevity?: string;
}

export default SummarizeBodyDto;
