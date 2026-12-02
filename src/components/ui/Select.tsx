import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
	Select as AriaSelect,
	Button,
	Label,
	ListBox,
	ListBoxItem,
	type ListBoxItemProps,
	type ListBoxProps,
	Popover,
	SelectValue,
} from "react-aria-components/Select";
import { baseMotionSettings } from "@/constants/motion.settings";
import camelCaseToTitleCase from "@/utils/camelCaseToTitleCase";
import { cn } from "@/utils/cn";
import { BUTTON_CLASSNAME } from "./Button";

const MotionAriaButton = motion.create(Button);
const MotionChevronDown = motion.create(ChevronDown);

interface Props<T> {
	label?: string;
	value?: T;
	onChange?: (value: T) => void;
	children?: React.ReactNode;
	items?: Iterable<T>;
}

export default function Select<T extends string>({
	label,
	children,
	items,
	value,
	onChange,
}: Props<T>) {
	return (
		<motion.div layout="position" transition={{ duration: 0.2 }}>
			<AriaSelect
				onChange={(value) => {
					if (value !== null) {
						onChange?.(value as T);
					}
				}}
				value={value}
				className="group flex flex-col gap-2 relative"
			>
				{label && <Label>{label}</Label>}
				<MotionAriaButton
					layout
					transition={{ duration: 0.2 }}
					className={cn(
						BUTTON_CLASSNAME,
						"outline-none bg-none bg-background/20 backdrop-blur-sm border-white/10 text-foreground hover:bg-surface hover:border-accent data-focus-visible:border-accent justify-center relative whitespace-nowrap group-data-[open=true]:border-accent",
					)}
				>
					<SelectValue>
						{({ selectedText }) => (
							<AnimatePresence mode="popLayout" initial={false}>
								<motion.span
									key={selectedText}
									layout="position"
									className="inline-block"
									{...baseMotionSettings}
								>
									{camelCaseToTitleCase(selectedText)}
								</motion.span>
							</AnimatePresence>
						)}
					</SelectValue>
					<MotionChevronDown
						layout="position"
						transition={{ duration: 0.2 }}
						strokeWidth={1.5}
						aria-hidden
					/>
				</MotionAriaButton>
				<Popover className="group/popover transition-[translate] duration-200 data-entering:-translate-y-1 data-exiting:translate-y-1">
					<ListBox
						className="absolute bg-background/20 backdrop-blur-sm border border-white/10 p-5 flex flex-col gap-2 rounded-md z-10 top-full mt-1 transition-opacity duration-200 group-data-entering/popover:opacity-0 group-data-exiting/popover:opacity-0"
						items={items}
					>
						{children}
					</ListBox>
				</Popover>
			</AriaSelect>
		</motion.div>
	);
}

export function SelectItem(props: ListBoxItemProps) {
	return (
		<ListBoxItem
			className="text-foreground hover:text-muted outline-0 cursor-pointer transition-colors duration-200 whitespace-nowrap data-selected:text-accent data-focused:text-muted"
			{...props}
		/>
	);
}

export function SelectSection<T>(props: ListBoxProps<T>) {
	return <ListBox {...props} />;
}
