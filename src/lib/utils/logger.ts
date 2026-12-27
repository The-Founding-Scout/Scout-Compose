import { error as errorLog } from '@tauri-apps/plugin-log';

import {
  trace,
  debug,
  info,
  warn
} from '@tauri-apps/plugin-log';

export const logger = {
  trace,
  debug,
  info,
  warn,
  error: (message: string, error?: unknown) => {
    const details =
      error instanceof Error
        ? `${error.message}\n${error.stack ?? ''}`
        : error
          ? String(error)
          : '';

    return error
      ? errorLog(`${message}: ${details}`)
      : errorLog(message);
  },
};