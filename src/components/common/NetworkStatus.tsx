import { useState, useEffect, useMemo } from "react";
import { useNetwork } from "ahooks";
import { Button } from "./Button";
import { LuTriangleAlert, LuWifiOff } from "react-icons/lu";

interface NetworkStatusState {
  isSlowConnection: boolean;
  showOverlay: boolean;
}

const NetworkSpeedType = {
  VERY_SLOW: "slow-2g",
  SLOW: "2g",
  OKAY: "3g",
  FAST: "4g",
}

const NetworkSpeed = {
  SLOW: "SLOW",
  FAST: "FAST",
}

const NetworkStatus: React.FC = () => {
  const { online: isConnectedToNetwork, effectiveType } = useNetwork();
  const [networkStatus, setNetworkStatus] = useState<NetworkStatusState>({
    isSlowConnection: false,
    showOverlay: !isConnectedToNetwork,
  });

  const networkSpeed = useMemo(() => {
    if (!isConnectedToNetwork || !effectiveType) return NetworkSpeed.FAST;
    return [NetworkSpeedType.FAST, NetworkSpeedType.OKAY].includes(effectiveType as typeof NetworkSpeedType[keyof typeof NetworkSpeedType])
      ? NetworkSpeed.FAST
      : NetworkSpeed.SLOW;
  }, [effectiveType, isConnectedToNetwork]);

  useEffect(() => {
    let slowConnectionTimeout: ReturnType<typeof setTimeout>;

    const updateNetworkStatus = (updates: Partial<NetworkStatusState>) => {
      setNetworkStatus(prev => ({ ...prev, ...updates }));
    };

    // Handle offline state
    if (!isConnectedToNetwork) {
      updateNetworkStatus({ isSlowConnection: false, showOverlay: true });
      return;
    }

    // Handle slow connection detection
    if (networkSpeed === NetworkSpeed.SLOW) {
      updateNetworkStatus({ isSlowConnection: true, showOverlay: true });
      slowConnectionTimeout = setTimeout(() => {
        updateNetworkStatus({ showOverlay: false });
      }, 60000);
    } else if (networkSpeed === NetworkSpeed.FAST) {
      updateNetworkStatus({ isSlowConnection: false, showOverlay: false });
    }

    return () => {
      if (slowConnectionTimeout) clearTimeout(slowConnectionTimeout);
    };
  }, [isConnectedToNetwork, networkSpeed]);

  const { isSlowConnection, showOverlay } = networkStatus;
  if (!showOverlay) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-start">
          <div className={`p-2 rounded-full ${!isConnectedToNetwork ? "bg-bg-red" : "bg-bg-yellow"}`}>
            {!isConnectedToNetwork ? (
              <LuWifiOff className={`h-6 w-6 ${!isConnectedToNetwork ? "text-red-500" : "text-warning"}`} />
            ) : (
              <LuTriangleAlert className={`h-6 w-6 ${!isConnectedToNetwork ? "text-red-500" : "text-warning"}`} />
            )}
            <span className="sr-only">{!isConnectedToNetwork ? "No Internet Connection" : "Slow Internet Connection"}</span>
          </div>
          <div className="ml-4 flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {!isConnectedToNetwork ? "No Internet Connection" : "Slow Internet Connection"}
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              {!isConnectedToNetwork
                ? "You appear to be offline. Please check your internet connection."
                : "Your internet connection seems to be slow. you may experience some interruptions with certain actions."}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              {isSlowConnection && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setNetworkStatus(prev => ({ ...prev, showOverlay: false }))}
                >
                  Continue Anyway
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkStatus;