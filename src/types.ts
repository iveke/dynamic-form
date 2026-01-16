export const ItemUnit = {
  EACH: "each",
  SQ_M: "sq-m",
} as const;

export type ItemUnit = (typeof ItemUnit)[keyof typeof ItemUnit];

export interface Item {
  id: string;
  name: string;
  unit: ItemUnit;
  rate: number;
}
