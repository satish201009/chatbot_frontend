// src/utils/cn.ts

import clsx from 'clsx';

/**
 * Utility for combining classnames
 * Similar to classnames or clsx library
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return clsx(classes);
};
