export interface SharedUser {
  name: string
  avatar: string
}

export interface NavigationItem {
  id: string
  label: string
  icon: string
}

export interface StorageInfo {
  used: number
  total: number
  unit: string
  percentage: number
}

export interface FolderItem {
  id: number
  name: string
  modifiedDate: string
  sharedUsers: SharedUser[]
  sharedUsersCount: number
  insideFiles: number
}

export interface RecentFileItem {
  id: number
  name: string
  size: string
  modifiedDate: string
  type: 'video' | 'image' | 'archive' | string
  icon: string
  sharedUsers: SharedUser[]
  sharedUsersCount: number
}

export interface DashboardData {
  navigation: NavigationItem[]
  storage: StorageInfo
  folders: FolderItem[]
  recentFiles: RecentFileItem[]
  user: SharedUser
}
