
/**
 * Debug utilities for development
 */

export const debug = {
  log: (...args: any[]) => {
    if (__DEV__) {
      console.log('[DEBUG]', ...args);
    }
  },

  error: (...args: any[]) => {
    if (__DEV__) {
      console.error('[ERROR]', ...args);
    }
  },

  warn: (...args: any[]) => {
    if (__DEV__) {
      console.warn('[WARN]', ...args);
    }
  },

  info: (...args: any[]) => {
    if (__DEV__) {
      console.info('[INFO]', ...args);
    }
  },

  table: (data: any) => {
    if (__DEV__) {
      console.table(data);
    }
  },

  group: (label: string) => {
    if (__DEV__) {
      console.group(label);
    }
  },

  groupEnd: () => {
    if (__DEV__) {
      console.groupEnd();
    }
  },

  time: (label: string) => {
    if (__DEV__) {
      console.time(label);
    }
  },

  timeEnd: (label: string) => {
    if (__DEV__) {
      console.timeEnd(label);
    }
  }
};

// Performance monitoring
export const performanceMonitor = {
  mark: (name: string) => {
    if (__DEV__ && typeof performance !== 'undefined') {
      performance.mark(name);
    }
  },

  measure: (name: string, startMark: string, endMark: string) => {
    if (__DEV__ && typeof performance !== 'undefined') {
      performance.measure(name, startMark, endMark);
      const measure = performance.getEntriesByName(name)[0];
      debug.log(`Performance: ${name} took ${measure.duration.toFixed(2)}ms`);
    }
  }
};
