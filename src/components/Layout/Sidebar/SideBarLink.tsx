import { BUTTON_BASE, BUTTON_INACTIVE } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import type { ComponentType } from 'react'
import { NavLink } from 'react-router'

interface Props {
  to: string
  icon: ComponentType<{ size?: number }>
  label: string
}

const SideBarLink = ({ to, icon: Icon, label }: Props) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          isActive
            ? `${BUTTON_BASE} text-accent bg-accent/10`
            : `${BUTTON_INACTIVE} hover:bg-surface`
        )
      }
    >
      <Icon size={20} />
      <span>{label}</span>
    </NavLink>
  )
}

export default SideBarLink
