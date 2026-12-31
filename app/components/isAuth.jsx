"use client";

import { useAuth } from "@/app/context/Auth";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// For the login page: send logged-in users to the dashboard.
export default function isAuth(Component) {
  return function IsAuth(props) {
    const { adminAuthState, isReady } = useAuth();
    const router = useRouter();
    const loggedIn = !!adminAuthState.token;

    useEffect(() => {
      if (isReady && loggedIn) {
        router.replace("/dashboard");
      }
    }, [isReady, loggedIn, router]);

    if (!isReady || loggedIn) return null;

    return <Component {...props} />;
  };
}
