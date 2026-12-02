import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteTask } from "../task.api";
import type { ITask } from "../task.types";

const useDeleteTask = () => {
	const queryClient = useQueryClient();

	const handleDeleteTask = useMutation({
		mutationFn: deleteTask,
		onMutate: async (id) => {
			await queryClient.cancelQueries({ queryKey: ["tasks"] });
			const previous = queryClient.getQueryData<ITask[]>(["tasks"]);
			queryClient.setQueryData<ITask[]>(["tasks"], (old) =>
				old?.filter((task) => task.id !== id),
			);
			return { previous };
		},
		onError: (error, _, context) => {
			queryClient.setQueryData(["tasks"], context?.previous);
			toast.error(
				error instanceof Error ? error.message : "Failed to delete task",
			);
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ["tasks"] });
		},
	});

	return { handleDeleteTask };
};

export default useDeleteTask;
