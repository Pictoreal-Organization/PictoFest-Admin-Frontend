"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import SideBar from "@/app/components/Sidebar";
import isNotAuth from "@/app/components/isNotAuth";
import { useAuth } from "@/app/context/Auth";
import { canAccess } from "@/app/permissions";

const DashboardLayout = ({ children }) => {
  const { adminAuthState } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const allowed = canAccess(adminAuthState.admin?.username, pathname);

  useEffect(() => {
    if (!allowed) {
      router.replace("/dashboard");
    }
  }, [allowed, router]);

  return (
    <main className="flex">
      <div className="w-1/5">
        <SideBar />
      </div>
      {allowed ? children : null}
    </main>
  );
};

export default isNotAuth(DashboardLayout);
