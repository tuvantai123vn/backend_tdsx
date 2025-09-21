import ExcelJS from 'exceljs'

export async function buildWeeklyReportSheet(rows: any[], sheetName: string){
  const wb = new ExcelJS.Workbook()
  const ws = wb.addWorksheet(sheetName)
  ws.columns = [
    { header: 'Mã VT', key: 'MA_VI_TINH', width: 16 },
    { header: 'Đơn chỉ lệnh', key: 'DON_CHI_LENH', width: 18 },
    { header: 'Mã SP', key: 'MA_SAN_PHAM', width: 16 },
    { header: 'SL tổng', key: 'SL_TONG', width: 12 },
    { header: 'SL trong tuần', key: 'SL_TRONG_TUAN', width: 16 },
    { header: 'SL còn lại', key: 'SL_CON_LAI', width: 14 },
  ]
  ws.addRows(rows)
  return wb
}
