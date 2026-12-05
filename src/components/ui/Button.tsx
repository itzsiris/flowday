import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Props = ComponentProps<"button"> & {
	variant?: "default" | "inactive" | "select";
};
export const BUTTON_BASE =
	"flex gap-2 items-center w-full px-2 py-1 cursor-pointer transition-[color,background-color,border-color,filter,opacity,translate] duration-200 border border-transparent rounded-md whitespace-nowrap bg-origin-border";
export const BUTTON_CLASSNAME = `${BUTTON_BASE} bg-accent hover:brightness-110 text-background hover:-translate-y-0.5`;
export const BUTTON_INACTIVE = `${BUTTON_BASE} bg-transparent text-muted hover:bg-background-inactive-hover hover:text-inactive-foreground-hover`;
export const BUTTON_DISABLED = "disabled:opacity-60";
export const SELECT_CLASSNAME = `${BUTTON_CLASSNAME} outline-none bg-none bg-transparent border-white/10 text-foreground hover:border-accent data-focus-visible:border-accent justify-center relative whitespace-nowrap group-data-[open=true]:border-accent w-fit self-end`;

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
				variant === "default"
					? BUTTON_CLASSNAME
					: variant === "inactive"
						? BUTTON_INACTIVE
						: SELECT_CLASSNAME,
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
