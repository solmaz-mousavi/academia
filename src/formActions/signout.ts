"use server"
import { cookies } from "next/headers";

	export const signout = async () => {
		(await cookies()).delete("token");
		
	}