import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Props = ComponentProps<"button"> & { variant?: "default" | "inactive" };
export const BUTTON_BASE =
	"flex gap-2 items-center w-full px-2 py-1 cursor-pointer transition-[color,background-color,border-color,filter,opacity,translate] duration-200 border border-transparent rounded-md whitespace-nowrap bg-origin-border";
export const BUTTON_CLASSNAME = `${BUTTON_BASE} bg-linear-to-br from-accent to-accent-secondary hover:brightness-110 text-foreground hover:-translate-y-0.5`;
export const BUTTON_INACTIVE = `${BUTTON_BASE} bg-transparent text-muted hover:bg-accent/10 hover:text-foreground`;
export const BUTTON_DISABLED = "disabled:opacity-60";

const Button = ({
	className,
	type = "button",
	children,
	variant = "default",
	...props
}: Props) => {
	return (
		<button
			className={cn(
				variant === "default" ? BUTTON_CLASSNAME : BUTTON_INACTIVE,
				BUTTON_DISABLED,
				className,
			)}
			type={type}
			{...props}
		>
			{children}
		</button>
	);
};

export default Button;
