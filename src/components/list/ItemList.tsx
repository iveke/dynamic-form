import { useItemListState } from "@/stores/useItemList";
import { ItemRow } from "./ItemRow";

export function ItemList() {
  const { items } = useItemListState();

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="bg-gray-50/50 rounded-lg border border-gray-100 overflow-hidden">
      <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 bg-gray-100/50 border-b border-gray-200 text-sm font-semibold text-gray-500">
        <div className="col-span-5 text-left">Item</div>
        <div className="col-span-3 text-left">Unit</div>
        <div className="col-span-2 text-left ">Labor Unit Rate</div>
        <div className="col-span-2"></div>
      </div>
      <div className="divide-y divide-gray-100 text-left">
        {items.map((item) => (
          <div key={item.id} className="group">
            <ItemRow item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
