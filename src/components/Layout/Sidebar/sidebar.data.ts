import {
  ChartColumnDecreasing,
  LayoutGridPlus,
  SlidersHorizontal,
  SquareCheckBig
} from 'lucide-react'

interface SidebarItem {
  label: string
  to: string
  icon: React.ComponentType
}

const SIDEBAR_DATA: SidebarItem[] = [
  {
    label: 'Kanban',
    to: '/',
    icon: LayoutGridPlus
  },
  {
    label: 'List',
    to: '/list',
    icon: SquareCheckBig
  },
  {
    label: 'Statistics',
    to: '/statistics',
    icon: ChartColumnDecreasing
  },
  {
    label: 'Settings',
    to: '/settings',
    icon: SlidersHorizontal
  }
]

export default SIDEBAR_DATA
