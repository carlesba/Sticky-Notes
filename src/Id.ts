export type IdGenerator = () => string;

export const generateId: IdGenerator = (): string =>
  [Date.now(), Math.round(Math.random() * 1000)].join("-");
