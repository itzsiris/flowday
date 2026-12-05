import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "react-router";
import { baseMotionSettings } from "@/constants/motion.settings";

type Props = {
	label: string;
	queriesArray: string[];
};

const ClearQueryButton = ({ label, queriesArray }: Props) => {
	const [searchParams, setSearchParams] = useSearchParams();
	const hasAny = queriesArray.some((key) => searchParams.has(key));

	const handleClearQueries = () => {
		setSearchParams((prev) => {
			const url = new URLSearchParams(prev);
			queriesArray.forEach((key) => {
				url.delete(key);
			});
			return url;
		});
	};

	if (!hasAny) return null;

	return (
		<AnimatePresence initial={false} mode="wait">
			<motion.div
				className="flex flex-col items-center justify-center self-end"
				layout="position"
				{...baseMotionSettings}
			>
				<button
					onClick={handleClearQueries}
					aria-label={label}
					className="flex items-center justify-center text-border duration-200 transition-[color,opacity] hover:text-priority-high cursor-pointer opacity-0 outline-0 group-hover:opacity-100 focus-visible:opacity-100 group-has-data-[open=true]:opacity-100 focus-visible:text-priority-high h-8.5"
					type="button"
				>
					<X strokeWidth={1.5} aria-hidden />
				</button>
			</motion.div>
		</AnimatePresence>
	);
};

export default ClearQueryButton;
