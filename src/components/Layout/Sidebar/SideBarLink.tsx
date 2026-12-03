import type { ComponentType } from "react";
import { NavLink } from "react-router";
import { BUTTON_CLASSNAME, BUTTON_INACTIVE } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

interface Props {
	to: string;
	icon: ComponentType<{ size?: number }>;
	label: string;
}

const SideBarLink = ({ to, icon: Icon, label }: Props) => {
	return (
		<NavLink
			to={to}
			className={({ isActive }) =>
				cn(
					isActive
						? `${BUTTON_CLASSNAME}`
						: `${BUTTON_INACTIVE} hover:bg-background-inactive-hover hover:text-inactive-foreground-hover`,
				)
			}
		>
			<Icon size={20} />
			<span>{label}</span>
		</NavLink>
	);
};

export default SideBarLink;
