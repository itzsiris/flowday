import { motion } from "motion/react";
import type { ComponentProps } from "react";
import Button from "./Button";

const MotionButtonElement = motion.create(Button);

const MotionButton = (props: ComponentProps<typeof MotionButtonElement>) => {
	return <MotionButtonElement {...props} />;
};

export default MotionButton;
