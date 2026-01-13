import type { PluginToUi, UiToPlugin } from "../../plugin/messaging/schema";

type Handler = (msg: PluginToUi) => void;

export const createClient = () => {
  const handlers = new Set<Handler>();

  window.onmessage = (event: MessageEvent) => {
    const msg = event.data?.pluginMessage as PluginToUi | undefined;
    if (!msg) return;
    handlers.forEach((h) => h(msg));
  };

  const send = (msg: UiToPlugin) => {
    parent.postMessage({ pluginMessage: msg }, "*");
  };

  const on = (h: Handler) => {
    handlers.add(h);
    return () => handlers.delete(h);
  };

  return { send, on };
};
