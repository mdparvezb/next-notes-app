"use client";
import { setEmailID, setUser } from "@/redux/feature/appSlicer";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const ProtectRoute = ({ children }) => {
  // const user = useSelector((store) => store.appSlicer.user);
  const path = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const includeRoutes = ["/", "/profile", "/viewnote"];

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("token"));
    const userDetails = JSON.parse(localStorage.getItem("user"));
    // if (!userDetails && !token) {
    //   router.replace("/login");
    // }

    if (userDetails && token) {
      if (token) {
        dispatch(setUser(userDetails.username));
        dispatch(setEmailID(userDetails.email));
      }

      if (userDetails.username && (path === "/login" || path === "/register")) {
        return router.replace("/");
      }
      if ((!userDetails.username && path.includes(includeRoutes))) {
        router.replace("/login");
      }
    }
  }, [path, router]);

  return <>{children}</>;
};

export default ProtectRoute;
