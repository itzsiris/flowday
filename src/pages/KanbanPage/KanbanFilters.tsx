import { LayoutGroup, motion } from "motion/react";
import type { SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import {
	ClearQueryButton,
	DatePicker,
	Input,
	MotionButton,
	Select,
	SelectItem,
} from "@/components/ui";
import { motionSettings } from "@/constants/motion.settings";
import { TASK_COLUMNS, TASK_PRIORITIES } from "@/entities/task";
import useDateUrlParam from "@/hooks/useDateUrlParam";
import useUrlParam from "@/hooks/useUrlParam";
import camelCaseToTitleCase from "@/utils/camelCaseToTitleCase";
import { formatDate } from "@/utils/formatDate";
import setOrDeleteParam from "@/utils/setOrDeleteParam";

const SELECTED_COLUMNS = ["all", ...TASK_COLUMNS] as const;
const SELECTED_PRIORITIES = ["all", ...TASK_PRIORITIES] as const;

const KanbanFilters = () => {
	const [searchParams, setSearchParams] = useSearchParams();
	const [selectedColumn, setSelectedColumn] = useUrlParam({
		paramName: "column",
		allowedValues: SELECTED_COLUMNS,
		defaultValue: "all",
	});
	const [selectedPriority, setSelectedPriority] = useUrlParam({
		paramName: "priority",
		allowedValues: SELECTED_PRIORITIES,
		defaultValue: "all",
	});
	const [selectedDate, setSelectedDate] = useDateUrlParam({
		paramName: "date",
	});
	const rawName = searchParams.get("name") ?? "";

	const handleFiltersSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const name = formData.get("rawName")?.toString().trim();
		setSearchParams((prev) => {
			const url = new URLSearchParams(prev);

			setOrDeleteParam({ url, paramName: "name", value: name });
			setOrDeleteParam({
				url,
				paramName: "column",
				value: selectedColumn,
				exclusionParam: "all",
			});
			setOrDeleteParam({
				url,
				paramName: "date",
				value: selectedDate ? formatDate(selectedDate) : undefined,
			});
			setOrDeleteParam({
				url,
				paramName: "priority",
				value: selectedPriority,
				exclusionParam: "all",
			});
			return url;
		});
	};
	return (
		<motion.form
			{...motionSettings}
			onSubmit={handleFiltersSubmit}
			className="flex gap-5 items-center group"
		>
			<LayoutGroup>
				<div className="flex flex-col gap-2">
					<label htmlFor="name">Name</label>
					<Input
						type="text"
						placeholder="Search tasks..."
						defaultValue={rawName}
						key={rawName}
						name="rawName"
						id="name"
						className="max-w-fit"
					/>
				</div>
				<Select
					label="Column"
					value={selectedColumn}
					onChange={setSelectedColumn}
				>
					{SELECTED_COLUMNS.map((column) => (
						<SelectItem id={column} textValue={column} key={column}>
							{camelCaseToTitleCase(column)}
						</SelectItem>
					))}
				</Select>
				<Select
					label="Priority"
					value={selectedPriority}
					onChange={setSelectedPriority}
				>
					{SELECTED_PRIORITIES.map((priority) => (
						<SelectItem id={priority} textValue={priority} key={priority}>
							{camelCaseToTitleCase(priority)}
						</SelectItem>
					))}
				</Select>
				<DatePicker
					label="Date"
					value={selectedDate}
					onChange={setSelectedDate}
				/>

				<MotionButton
					layout="position"
					type="submit"
					className="max-w-fit self-end"
					transition={{ duration: 0.2 }}
				>
					Search
				</MotionButton>
				<ClearQueryButton
					label="Clear"
					queriesArray={["name", "column", "date", "priority"]}
				/>
			</LayoutGroup>
		</motion.form>
	);
};

export default KanbanFilters;
