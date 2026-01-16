import { useFormState } from "@/stores/useFormState";
import { useItemListState } from "@/stores/useItemList";
import { ItemUnit } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Combobox } from "@/components/ui/combobox-editable";
import { v4 as uuidv4 } from "uuid";
import { ItemSelectOptions, ItemUnitOptions } from "./constant";

export function AddItemForm() {
  const { name, unit, rate, update, reset } = useFormState();
  const { addItem } = useItemListState();

  const handleAdd = () => {
    if (name && unit && rate !== null) {
      addItem({
        id: uuidv4(),
        name,
        unit,
        rate,
      });
    }
    reset();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-blue-50/50 p-4 rounded-lg border border-dashed border-blue-200">
      <div className="md:col-span-5 space-y-2 text-left">
        <Tooltip>
          <TooltipTrigger asChild>
            <Label
              htmlFor="item-name"
              className="text-sm font-medium text-gray-900 truncate block"
            >
              Select Item
            </Label>
          </TooltipTrigger>
          <TooltipContent>
            <p>Select Item</p>
          </TooltipContent>
        </Tooltip>
        <Combobox
          value={name}
          onChange={(val) => update({ name: val })}
          options={ItemSelectOptions}
          placeholder="Select or enter item"
        />
      </div>

      <div className="md:col-span-3 space-y-2 text-left">
        <Tooltip>
          <TooltipTrigger asChild>
            <Label
              htmlFor="item-unit"
              className="text-sm font-medium text-gray-900 truncate block"
            >
              Unit
            </Label>
          </TooltipTrigger>
          <TooltipContent>
            <p>Unit</p>
          </TooltipContent>
        </Tooltip>
        <Select
          value={unit || ""}
          onValueChange={(val) => update({ unit: val as ItemUnit })}
        >
          <SelectTrigger id="item-unit" className="bg-white">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {ItemUnitOptions.map((unit) => (
              <SelectItem key={unit.value} value={unit.value}>
                {unit.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="md:col-span-2 space-y-2 text-left">
        <Tooltip>
          <TooltipTrigger asChild>
            <Label
              htmlFor="item-rate"
              className="text-sm font-medium text-gray-900 truncate block"
            >
              Enter Labor Unit Rate
            </Label>
          </TooltipTrigger>
          <TooltipContent>
            <p>Enter Labor Unit Rate</p>
          </TooltipContent>
        </Tooltip>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-900">
            $
          </span>
          <Input
            id="item-rate"
            type="number"
            className="pl-6 bg-white"
            value={rate !== null ? rate : ""}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              if (val > 99999) {
                return;
              }
              update({ rate: isNaN(val) ? null : val });
            }}
          />
        </div>
      </div>

      <div className="md:col-span-2">
        <Button
          onClick={handleAdd}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
          disabled={!name || !unit || rate === null}
        >
          Add Item
        </Button>
      </div>
    </div>
  );
}
