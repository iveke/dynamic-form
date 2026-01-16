import "./App.css";
import { useState } from "react";
import { AddItemForm } from "@/components/form/AddItemForm";
import { ItemList } from "@/components/list/ItemList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gray-900 flex items-start justify-center p-4 pt-10 md:pt-20">
        <Card className="w-full max-w-5xl shadow-lg border-0">
          <CardHeader
            className="flex flex-row items-center justify-between pb-6 px-4 md:px-6 pt-5 md:pt-6 cursor-pointer transition-colors rounded-t-xl"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <CardTitle className="text-xl font-bold text-gray-800">
              Primary Items
            </CardTitle>
            <ChevronUp
              className={cn(
                "h-5 w-5 text-gray-500 transition-transform duration-200",
                isExpanded ? "" : "rotate-180"
              )}
            />
          </CardHeader>
          <div
            className={cn(
              "grid transition-all duration-300 ease-in-out",
              isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <CardContent className="space-y-6 px-4 md:px-6 pb-5 md:pb-6 pt-0">
                <AddItemForm />
                <ItemList />
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </TooltipProvider>
  );
}

export default App;
