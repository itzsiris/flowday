import { DragDropProvider } from "@dnd-kit/react";
import { LayoutGroup, motion } from "motion/react";
import { useSearchParams } from "react-router";
import { StatusMessage, Title } from "@/components/ui";
import {
	filterTasks,
	ORDER_VARIANTS,
	SORT_VARIANTS,
	sortTasks,
	TASK_COLUMNS,
	TASK_PRIORITIES,
	useMoveTask,
	useTasks,
} from "@/entities/task";
import parseDate from "@/utils/parseDate";
import KanbanSwitcher from "./KanbanSwitcher";
import KanbanTaskColumn from "./KanbanTaskColumn";

const KanbanPage = () => {
	const { tasks, error, isLoading } = useTasks();
	const { handleMoveTask } = useMoveTask();
	const [searchParams] = useSearchParams();

	const rawName = searchParams.get("name") ?? "";
	const rawColumn = searchParams.get("column");
	const rawDate = searchParams.get("date");
	const rawPriority = searchParams.get("priority");

	const sortBy = searchParams.get("sortBy");
	const order = searchParams.get("order");

	const filteredTasks = filterTasks({
		tasks,
		name: rawName.trim().toLowerCase(),
		column: TASK_COLUMNS.find((column) => column === rawColumn) ?? null,
		priority:
			TASK_PRIORITIES.find((priority) => priority === rawPriority) ?? null,
		date: parseDate(rawDate) ?? null,
	});
	const sortedTasks = sortTasks({
		tasks: filteredTasks,
		sortBy: SORT_VARIANTS.find((variant) => variant === sortBy) ?? null,
		order: ORDER_VARIANTS.find((variant) => variant === order) ?? null,
	});

	if (isLoading) {
		return <StatusMessage>Loading...</StatusMessage>;
	}

	if (error) {
		return <StatusMessage>Error loading tasks</StatusMessage>;
	}

	return (
		<div className="p-5 flex flex-col gap-5">
			<Title>Kanban</Title>
			<LayoutGroup>
				<motion.div layout="position">
					<KanbanSwitcher />
				</motion.div>
				<motion.div layout="position">
					<DragDropProvider
						onDragEnd={(event) => {
							const { operation, canceled } = event;
							const { source, target } = operation;

							if (canceled || !source || !target) return;

							const taskId = Number(source.data?.taskId);
							const newColumnId = TASK_COLUMNS.find(
								(column) => column === target.id,
							);

							if (!newColumnId || Number.isNaN(taskId)) return;
							const currentTask = tasks.find((task) => task.id === taskId);
							if (!currentTask || currentTask.column === newColumnId) return;

							handleMoveTask.mutate({
								id: taskId,
								from: currentTask.column,
								to: newColumnId,
							});
						}}
					>
						<div className="flex justify-between">
							<KanbanTaskColumn tasks={sortedTasks} column="today" />
							<KanbanTaskColumn tasks={sortedTasks} column="tomorrow" />
							<KanbanTaskColumn tasks={sortedTasks} column="onThisWeek" />
							<KanbanTaskColumn tasks={sortedTasks} column="onNextWeek" />
							<KanbanTaskColumn tasks={sortedTasks} column="completed" />
						</div>
					</DragDropProvider>
				</motion.div>
			</LayoutGroup>
		</div>
	);
};

export default KanbanPage;
