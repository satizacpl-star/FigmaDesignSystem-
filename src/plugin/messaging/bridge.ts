import type { PluginToUi, UiToPlugin } from "./schema";

export const postToUi = (msg: PluginToUi) => {
  figma.ui.postMessage(msg);
};

export const onUiMessage = (handler: (msg: UiToPlugin) => Promise<void> | void) => {
  figma.ui.onmessage = (msg: UiToPlugin) => {
    void handler(msg);
  };
};
