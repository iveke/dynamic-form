import { useState, useEffect } from "react";
import { Item, ItemUnit } from "@/types";
import { useItemListState } from "@/stores/useItemList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Check, X, Pencil } from "lucide-react";
import { Combobox } from "@/components/ui/combobox-editable";
import { ItemSelectOptions } from "@/components/form/constant";

interface ItemRowProps {
  item: Item;
}

export function ItemRow({ item }: ItemRowProps) {
  const { removeItem, updateItem } = useItemListState();
  const [isEditing, setIsEditing] = useState(false);
  const [editState, setEditState] = useState<Item>(item);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSave = () => {
    updateItem(item.id, editState);
    setIsEditing(false);
  };

  const confirmDelete = () => {
    removeItem(item.id);
    setShowDeleteDialog(false);
  };

  const deleteConfirmDialog = isDesktop ? (
    <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Item</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{item.name}"? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Delete Item</DrawerTitle>
          <DrawerDescription>
            Are you sure you want to delete "{item.name}"? This action cannot be
            undone.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-2">
          <Button variant="destructive" onClick={confirmDelete}>
            Delete
          </Button>
          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
            Cancel
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );

  if (isEditing) {
    return (
      <>
        {deleteConfirmDialog}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 bg-white border-b last:border-0 border-gray-100 animate-in fade-in">
          <div className="md:col-span-5 order-1 md:order-1">
            <Combobox
              value={editState.name}
              onChange={(val) => setEditState({ ...editState, name: val })}
              options={ItemSelectOptions}
            />
          </div>
          <div className="md:col-span-3 order-2 md:order-2">
            <Select
              value={editState.unit}
              onValueChange={(val) =>
                setEditState({ ...editState, unit: val as ItemUnit })
              }
            >
              <SelectTrigger className="bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ItemUnit.EACH}>Each</SelectItem>
                <SelectItem value={ItemUnit.SQ_M}>Sq M</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="relative md:col-span-2 order-3 md:order-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              $
            </span>
            <Input
              type="number"
              value={editState.rate}
              onChange={(e) =>
                setEditState({
                  ...editState,
                  rate: parseFloat(e.target.value) || 0,
                })
              }
              className="pl-6 bg-white"
            />
          </div>
          <div className="flex justify-end gap-2 md:col-span-2 order-4 md:order-4">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50"
              onClick={handleSave}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => setShowDeleteDialog(true)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {deleteConfirmDialog}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-x-4 gap-y-2 md:gap-4 items-center p-4 bg-white border-b last:border-0 border-gray-100 hover:bg-gray-50 transition-colors">
        <div className="col-span-1 md:col-span-5 order-1 md:order-1 font-medium text-gray-900 truncate" title={item.name}>
          {item.name}
        </div>
        <div className="col-span-1 md:col-span-2 order-2 md:order-4 flex justify-end gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-gray-400 hover:text-blue-500"
            onClick={() => setIsEditing(true)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={() => setShowDeleteDialog(true)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="col-span-1 md:col-span-3 order-3 md:order-2 font-medium text-gray-900 uppercase text-sm">
          {item.unit}
        </div>
        <div className="col-span-1 md:col-span-2 order-4 md:order-3 font-mono text-gray-900 text-right md:text-left">
          ${" "}
          {item.rate.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>
    </>
  );
}
