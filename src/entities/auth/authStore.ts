import type { Session } from "@supabase/supabase-js";
import { create } from "zustand";

interface AuthState {
	session: Session | null;
	isAuthLoading: boolean;
	setSession: (session: Session | null) => void;
}

const authStore = create<AuthState>((set) => ({
	session: null,
	isAuthLoading: true,
	setSession: (session) => set({ session, isAuthLoading: false }),
}));

export default authStore;
