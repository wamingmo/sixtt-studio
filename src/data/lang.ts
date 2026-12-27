export type Lang = 'zh' | 'en';

/** 一份内容同时带上中英文 */
export type L<T> = Record<Lang, T>;
