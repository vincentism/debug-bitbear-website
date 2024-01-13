export class Time {
  public static Now(): number {
    return Date.now() / 1000;
  }

  // 传入时间戳，返回格式化后的时间，例如 2022-03-03
  public static FormatDate(timestamp: number): string {
    const date = new Date(timestamp * 1000);
    return date.toISOString().split("T")[0];
  }

  // 传入时间戳，返回到期时间还有多少天
  public static GetDaysLeft(timestamp: number): number {
    const now = Time.Now();
    const daysLeft = Math.floor((timestamp - now) / 86400);
    return daysLeft;
  }
}
