import { ArrowUp } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import { MotionButton, Select, SelectItem } from "@/components/ui";
import {
	baseMotionSettings,
	motionSettings,
} from "@/constants/motion.settings";
import { ORDER_VARIANTS, SORT_VARIANTS } from "@/entities/task/task.types";
import useUrlParam from "@/hooks/useUrlParam";
import camelCaseToTitleCase from "@/utils/camelCaseToTitleCase";
import { cn } from "@/utils/cn";
import setOrDeleteParam from "@/utils/setOrDeleteParam";

const MotionArrow = motion.create(ArrowUp);

const KanbanSorting = () => {
	const [, setSearchParams] = useSearchParams();
	const [selectedSortType, setSelectedSortType] = useUrlParam({
		paramName: "sortBy",
		allowedValues: SORT_VARIANTS,
		defaultValue: "none",
	});
	const [selectedOrder, setSelectedOrder] = useUrlParam({
		paramName: "order",
		allowedValues: ORDER_VARIANTS,
		defaultValue: "asc",
	});

	const handleSortingSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSearchParams((prev) => {
			const url = new URLSearchParams(prev);
			setOrDeleteParam({
				url,
				paramName: "sortBy",
				value: selectedSortType,
				exclusionParam: "none",
			});
			setOrDeleteParam({
				url,
				paramName: "order",
				value: selectedOrder,
				exclusionParam: "asc",
			});
			return url;
		});
	};

	return (
		<motion.form
			className="flex gap-5 items-center group"
			{...motionSettings}
			onSubmit={handleSortingSubmit}
		>
			<LayoutGroup>
				<Select
					label="Sort by"
					value={selectedSortType}
					onChange={setSelectedSortType}
				>
					{SORT_VARIANTS.map((column) => (
						<SelectItem id={column} key={column} textValue={column}>
							{camelCaseToTitleCase(column)}
						</SelectItem>
					))}
				</Select>
				<motion.div layout="position" className="flex flex-col gap-2">
					<label htmlFor="order">Order</label>
					<MotionButton
						layout
						transition={{ duration: 0.2 }}
						id="order"
						variant="select"
						onClick={() =>
							setSelectedOrder(selectedOrder === "asc" ? "desc" : "asc")
						}
					>
						<AnimatePresence mode="popLayout" initial={false}>
							<motion.span
								key={selectedOrder}
								layout="position"
								className="inline-block"
								{...baseMotionSettings}
							>
								{selectedOrder === "asc" ? "Ascending" : "Descending"}
							</motion.span>
						</AnimatePresence>
						<MotionArrow
							layout
							className={cn(
								"transition-transform duration-200",
								selectedOrder === "desc" && "rotate-180",
							)}
							transition={{ duration: 0.2 }}
							aria-hidden
							strokeWidth={1.5}
						/>
					</MotionButton>
				</motion.div>
				<MotionButton
					layout="position"
					type="submit"
					className="max-w-fit self-end"
					transition={{ duration: 0.2 }}
				>
					Search
				</MotionButton>
			</LayoutGroup>
		</motion.form>
	);
};

export default KanbanSorting;
