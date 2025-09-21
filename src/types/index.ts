export type Role = 'SQ' | 'QL' | 'CT'

export interface JWTPayload {
  sub: string
  role: Role
  dept?: string
}
