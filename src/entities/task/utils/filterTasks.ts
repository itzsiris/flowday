import { formatDate } from "@/utils/formatDate";
import type { ITask, TTaskColumn, TTaskPriority } from "../task.types";

interface Props {
	tasks: ITask[];
	name: string;
	column: TTaskColumn | null;
	priority: TTaskPriority | null;
	date: Date | null;
}

const filterTasks = ({
	tasks,
	name,
	column,
	priority,
	date,
}: Props): ITask[] => {
	const normalizedName = name?.toLowerCase().trim();

	return tasks.filter((task) => {
		const matchesName = normalizedName
			? task.name.toLowerCase().includes(normalizedName)
			: true;
		const matchesColumn = column ? task.column === column : true;
		const matchesPriority = priority ? task.priority === priority : true;
		const matchesDate = date
			? formatDate(task.date) === formatDate(date)
			: true;

		return matchesName && matchesColumn && matchesPriority && matchesDate;
	});
};

export default filterTasks;
