export const TASK_COLUMNS = [
	"today",
	"tomorrow",
	"onThisWeek",
	"onNextWeek",
	"completed",
] as const;

export const TASK_PRIORITIES = ["low", "medium", "high"] as const;

export type TTaskColumn = (typeof TASK_COLUMNS)[number];

export type TTaskPriority = (typeof TASK_PRIORITIES)[number];

export interface ITask {
	id: number;
	date: string;
	name: string;
	priority: TTaskPriority;
	column: TTaskColumn;
	lastColumnBeforeCompleted: TTaskColumn | null;
}
