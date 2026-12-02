import { Navigate, Outlet } from "react-router";
import Layout from "@/components/Layout/Layout";
import authStore from "@/entities/auth/authStore";

export const RequireAuth = () => {
	const session = authStore((state) => state.session);
	return session ? (
		<Layout>
			<Outlet />
		</Layout>
	) : (
		<Navigate to="/auth" replace />
	);
};

export const GuestOnly = () => {
	const session = authStore((state) => state.session);
	return session ? <Navigate to="/" replace /> : <Outlet />;
};
