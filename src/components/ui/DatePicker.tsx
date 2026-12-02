import { CalendarDate, getLocalTimeZone } from "@internationalized/date";
import { ArrowLeft, ArrowRight, CalendarIcon } from "lucide-react";
import { motion } from "motion/react";
import { Dialog, Heading } from "react-aria-components";
import {
	DatePicker as AriaDatePicker,
	Button,
	Calendar,
	CalendarCell,
	CalendarGrid,
	DateInput,
	DateSegment,
	Group,
	Label,
	Popover,
} from "react-aria-components/DatePicker";
import { cn } from "@/utils/cn";
import { BUTTON_CLASSNAME } from "./Button";

interface Props {
	label: string;
	value: Date | undefined;
	onChange: (value: Date | undefined) => void;
}

const toCalendarDate = (date: Date) =>
	new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());

const DatePicker = ({ label, value, onChange }: Props) => {
	return (
		<motion.div layout="position" transition={{ duration: 0.2 }}>
			<AriaDatePicker
				className="group flex flex-col gap-2 relative"
				value={value ? toCalendarDate(value) : null}
				onChange={(date) =>
					onChange(date ? date.toDate(getLocalTimeZone()) : undefined)
				}
			>
				{<Label>{label}</Label>}
				<Group
					className={cn(
						BUTTON_CLASSNAME,
						"outline-none bg-none bg-background/20 backdrop-blur-sm border-white/10 text-foreground hover:bg-surface hover:border-accent data-focus-visible:border-accent justify-center relative whitespace-nowrap group-data-[open=true]:border-accent",
					)}
				>
					<DateInput>
						{(segment) => (
							<DateSegment
								className="outline-none data-focused:text-accent transition-colors duration-200"
								segment={segment}
							/>
						)}
					</DateInput>
					<Button className="cursor-pointer outline-none data-focus-visible:text-accent hover:text-accent transition-colors duration-200">
						<CalendarIcon strokeWidth={1.5} aria-hidden />
					</Button>
				</Group>
				<Popover className="group/popover transition-[translate] duration-200 data-entering:-translate-y-1 data-exiting:translate-y-1">
					<Dialog className="absolute bg-background/20 backdrop-blur-sm border border-white/10 p-5 flex flex-col gap-2 rounded-md z-10 top-full mt-1 transition-opacity duration-200 group-data-entering/popover:opacity-0 group-data-exiting/popover:opacity-0">
						<Calendar className="text-foreground">
							<header className="flex gap-8 text-center items-center justify-center mb-2">
								<Button
									slot="previous"
									className="outline-none cursor-pointer data-focus-visible:text-accent hover:text-accent transition-colors duration-200"
								>
									<ArrowLeft strokeWidth={1.5} />
								</Button>
								<Heading className="flex whitespace-nowrap font-bold" />
								<Button
									slot="next"
									className="outline-none cursor-pointer data-focus-visible:text-accent hover:text-accent transition-colors duration-200"
								>
									<ArrowRight strokeWidth={1.5} />
								</Button>
							</header>
							<CalendarGrid className="w-full text-center ">
								{(date) => (
									<CalendarCell
										date={date}
										className="p-2 outline-none rounded-full cursor-pointer data-focus-visible:text-accent hover:text-accent transition-colors duration-200 data-selected:text-accent data-selected:font-bold"
									/>
								)}
							</CalendarGrid>
						</Calendar>
					</Dialog>
				</Popover>
			</AriaDatePicker>
		</motion.div>
	);
};

export default DatePicker;
