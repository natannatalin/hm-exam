export interface ContactDto {
  name: string;
  phone: string;
  email: string;
  department: string;
  description: string;
}

export interface ContactStatisticsDto {
    department: number;
    currentMonthCount: number;
    previousMonthCount: number;
    previousYearSameMonthCount: number;
}
