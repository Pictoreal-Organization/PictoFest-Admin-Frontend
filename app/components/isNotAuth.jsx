"use client";

import { useAuth } from "@/app/context/Auth";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// For protected pages: send users without a token to the login page.
export default function isNotAuth(Component) {
  return function IsNotAuth(props) {
    const { adminAuthState, isReady } = useAuth();
    const router = useRouter();
    const loggedIn = !!adminAuthState.token;

    useEffect(() => {
      if (isReady && !loggedIn) {
        router.replace("/");
      }
    }, [isReady, loggedIn, router]);

    if (!isReady || !loggedIn) return null;

    return <Component {...props} />;
  };
}
