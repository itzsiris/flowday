import type { ITask, TOrderVariant, TSortVariant } from "../task.types";

import { PRIORITY_LEVELS } from "../task.types";

interface Props {
	tasks: ITask[];
	sortBy: TSortVariant | null;
	order: TOrderVariant | null;
}

const sortTasks = ({ tasks, sortBy, order }: Props) => {
	const multiplier = order === "desc" ? -1 : 1;
	if (sortBy === "name") {
		return [...tasks].sort((a, b) => a.name.localeCompare(b.name) * multiplier);
	}
	if (sortBy === "priority") {
		return [...tasks].sort(
			(a, b) =>
				(PRIORITY_LEVELS[a.priority] - PRIORITY_LEVELS[b.priority]) *
				multiplier,
		);
	}
	if (sortBy === "date") {
		return [...tasks].sort((a, b) => a.date.localeCompare(b.date) * multiplier);
	}
	return tasks;
};

export default sortTasks;
