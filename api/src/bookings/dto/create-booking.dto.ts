import { IsInt, IsString, IsDateString, IsOptional, Matches } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  /** YYYY-MM-DD */
  @IsDateString()
  date: string;

  /** HH:mm */
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'startTime must be in HH:mm format',
  })
  startTime: string;

  /** HH:mm */
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'endTime must be in HH:mm format',
  })
  endTime: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
