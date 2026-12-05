export const TASK_COLUMNS = [
	"today",
	"tomorrow",
	"onThisWeek",
	"onNextWeek",
	"completed",
] as const;

export const TASK_PRIORITIES = ["low", "medium", "high"] as const;
export const SORT_VARIANTS = ["none", "name", "priority", "date"] as const;
export const ORDER_VARIANTS = ["asc", "desc"] as const;

export const PRIORITY_LEVELS: Record<TTaskPriority, number> = {
	low: 1,
	medium: 2,
	high: 3,
} as const;

export type TTaskColumn = (typeof TASK_COLUMNS)[number];
export type TTaskPriority = (typeof TASK_PRIORITIES)[number];
export type TSortVariant = (typeof SORT_VARIANTS)[number];
export type TOrderVariant = (typeof ORDER_VARIANTS)[number];

export interface ITask {
	id: number;
	date: string;
	name: string;
	priority: TTaskPriority;
	column: TTaskColumn;
	lastColumnBeforeCompleted: TTaskColumn | null;
}
