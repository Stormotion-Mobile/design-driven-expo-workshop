import { type SFSymbol } from "sf-symbols-typescript";

export type OperationItemType = {
  icon: SFSymbol;
  title: string;
  amount: string;
  type: "buy" | "topUp";
};

export function OperationItem({
  icon,
  title,
  amount,
  type = "buy",
}: OperationItemType) {
  //TODO: Operation item component
  return <></>;
}
