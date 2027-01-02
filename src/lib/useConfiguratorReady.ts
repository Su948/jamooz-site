import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const interactive = () => true;
const serverPreview = () => false;

// Keep the server preview inert until React has attached its click handlers.
export function useConfiguratorReady() {
  return useSyncExternalStore(subscribe, interactive, serverPreview);
}
