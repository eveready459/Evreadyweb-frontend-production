"use client";

import React, { useEffect, useState, ReactNode } from "react";
import ErrorMessage from "./ErrorMessage";

interface NetworkStatusHandlerProps {
  children: ReactNode;
}

const NetworkStatusHandler: React.FC<NetworkStatusHandlerProps> = ({
  children,
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(true);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);

    updateOnlineStatus(); // initial check

    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  if (!isOnline) {
    return <ErrorMessage type="no-internet" />;
  }

  return <>{children}</>;
};
export default NetworkStatusHandler;
