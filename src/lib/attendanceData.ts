// // 勤怠データ（モック）

// 勤怠データ管理

export type AttendanceType =
  | '出勤'
  | '欠勤'
  | 'みなし出勤'
  | '休日'
  | '法定休日労働'
  | '所定休日労働';

export interface AttendanceRecord {
  date: string;
  dayOfWeek: string;
  isHoliday: boolean;
  holidayName?: string;
  type: AttendanceType;
  note: string;
}

export interface AttendanceChange {
  date: string;
  oldType: AttendanceType;
  newType: AttendanceType;
  oldNote: string;
  newNote: string;
}

// カレンダー生成（2026年2月）
export function generateCalendar(year: number, month: number): AttendanceRecord[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const calendar: AttendanceRecord[] = [];

  const holidays: { [key: string]: string } = {
    '2026-02-11': '建国記念の日',
    '2026-02-23': '天皇誕生日',
  };

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day);
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayOfWeek = ['日', '月', '火', '水', '木', '金', '土'][date.getDay()];
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const isHoliday = holidays[dateStr] !== undefined;

    let type: AttendanceType = '出勤';
    if (isHoliday || isWeekend) {
      type = '休日';
    }

    calendar.push({
      date: dateStr,
      dayOfWeek,
      isHoliday,
      holidayName: holidays[dateStr],
      type,
      note: '',
    });
  }

  return calendar;
}

// 勤怠区分の選択肢
export const attendanceTypeOptions = [
  { value: '出勤', label: '出勤' },
  { value: '欠勤', label: '欠勤' },
  { value: 'みなし出勤', label: 'みなし出勤' },
  { value: '休日', label: '休日' },
  { value: '法定休日労働', label: '法定休日労働' },
  { value: '所定休日労働', label: '所定休日労働' },
];

// 欠勤理由の選択肢
export const absenceReasonOptions = [
  { value: '体調不良', label: '体調不良' },
  { value: '私用', label: '私用' },
  { value: '家庭の事情', label: '家庭の事情' },
  { value: '交通機関の遅延', label: '交通機関の遅延' },
  { value: 'その他', label: 'その他' },
];
