// Adjust columns to your Google Sheets headers
export const SHEETS = {
  PROD: 'IN_MAY&LASER',
  USERS: 'TIEN_DO_DU_AN',
  MAT: 'MUA_LIEU',
} as const

export const prodColumns = [
  'MA_VI_TINH','MA_SAN_PHAM','DON_CHI_LENH','BO_PHAN',
  'NGAY_BAT_DAU','NGAY_KET_THUC',
  'SL_TONG','SL_DA_LAM','NGAY_YEU_CAU_KH','GHI_CHU'
] as const
export type ProdRow = Record<typeof prodColumns[number], string>

export const matColumns = [
  'MA_LIEU','TEN_LIEU','DON_VI','SL_XIN_MUA','NGAY_XIN_MUA',
  'NGAY_DU_KIEN_VE','SL_NHAN_THUC_TE','NGAY_NHAN_THUC_TE','GHI_CHU'
] as const
export type MatRow = Record<typeof matColumns[number], string>

export const userColumns = ['USERNAME','PASSWORD_HASH','ROLE','BO_PHAN','MO_TA'] as const
export type UserRow = Record<typeof userColumns[number], string>
