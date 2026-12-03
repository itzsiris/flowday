import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { motionSettings } from "@/constants/motion.settings";
import CustomToaster from "../ui/CustomToaster";
import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";

const Layout = ({ children }: { children: ReactNode }) => {
	const { pathname } = useLocation();
	return (
		<div className="relative flex flex-col h-screen text-foreground overflow-x-hidden">
			<div className="relative z-10 flex flex-col flex-1 min-h-0">
				<Header />
				<div className="flex flex-1 min-h-0">
					<Sidebar />
					<CustomToaster />
					<main className="flex-1 overflow-y-auto relative isolate">
						<motion.div key={pathname} {...motionSettings}>
							{children}
						</motion.div>
					</main>
				</div>
			</div>
		</div>
	);
};

export default Layout;
