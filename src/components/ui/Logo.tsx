import { ListTodo } from "lucide-react";
import { Link } from "react-router";
import { cn } from "@/utils/cn";

const Logo = ({
	size = 36,
	className,
}: {
	size?: number;
	className?: string;
}) => {
	return (
		<Link to="/" className="flex gap-2 items-center justify-center">
			<ListTodo
				size={size}
				strokeWidth={2}
				color="var(--color-background)"
				className="bg-accent rounded-md p-2"
			/>
			<span className={cn("text-2xl text-foreground font-bold", className)}>
				Flowday
			</span>
		</Link>
	);
};

export default Logo;
