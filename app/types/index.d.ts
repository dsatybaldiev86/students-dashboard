import type { AvatarProps } from '@nuxt/ui'

export type UserStatus = 'subscribed' | 'unsubscribed' | 'bounced'
export type SaleStatus = 'paid' | 'failed' | 'refunded'
export type StudentStatus = 'active' | 'inactive' | 'graduated' | 'suspended'
export type Gender = 'male' | 'female' | 'other'
export type Department = 'COM' | 'MAT' | 'EEAIR' | 'IEMIT'

export interface User {
  id: number
  name: string
  email: string
  avatar?: AvatarProps
  status: UserStatus
  location: string
}

export interface Mail {
  id: number
  unread?: boolean
  from: User
  subject: string
  body: string
  date: string
}

export interface Student {
  id: number
  student_number: string
  first_name: string
  last_name: string
  gender: Gender
  date_of_birth: string
  nationality_id: number
  email: string
  phone: string
  photo_url: string
  status: StudentStatus
  department: Department
  created_at: string
  updated_at: string
}

export interface Nationality {
  id: number
  name: string
}

export interface Member {
  name: string
  username: string
  role: 'member' | 'owner'
  avatar: AvatarProps
}

export interface Stat {
  title: string
  icon: string
  value: number | string
  variation: number
  formatter?: (value: number) => string
}

export interface Sale {
  id: string
  date: string
  status: SaleStatus
  email: string
  amount: number
}

export interface Notification {
  id: number
  unread?: boolean
  sender: User
  body: string
  date: string
}

export type Period = 'daily' | 'weekly' | 'monthly'

export interface Range {
  start: Date
  end: Date
}
