import { BUTTON_CLASSNAME, BUTTON_INACTIVE } from '@/components/ui/Button'
import type { ComponentType } from 'react'
import { NavLink } from 'react-router'

interface Props {
  to: string
  icon: ComponentType<{ size?: number }>
  label: string
}

const SideBarLink = ({ to, icon: Icon, label }: Props) => {
  return (
    <NavLink to={to} className={({ isActive }) => (isActive ? BUTTON_CLASSNAME : BUTTON_INACTIVE)}>
      <Icon size={20} />
      <span>{label}</span>
    </NavLink>
  )
}

export default SideBarLink
