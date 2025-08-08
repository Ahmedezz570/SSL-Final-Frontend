
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";

export interface Tool {
  _id: string;
  name: string;
  category: string;
  quantity: number;
  status: "available" | "rented" | "maintenance";
}

interface RentalFormProps {
  tool: Tool;
}

const RentalForm = ({ tool }: RentalFormProps) => {
  const [isGraduation, setIsGraduation] = useState("");
 const [startDate, setStartDate] = useState<Date | undefined>(new Date());
const [returnDate, setReturnDate] = useState<Date | undefined>(new Date(Date.now() + 86400000 * 7));
const [quantity, setQuantity] = useState(1);
const maxQuantity = Number(tool.quantity) > 0 ? tool.quantity : 1;


  const [purpose, setPurpose] = useState("");
  const { toast } = useToast();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

 if (!startDate || !returnDate || !purpose || !isGraduation) {
  toast({
    variant: "destructive",
    title: "Missing Data",
    description: "Please fill in all the required fields.",
  });
  return;
}

  try {
    const token = localStorage.getItem("token");
    const today = new Date();

    const response = await fetch(`https://final-test-murex.vercel.app/api/rent/${tool._id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { "Authorization": `Bearer ${token}` }),
      },
    body: JSON.stringify({
  expectedReturnDate: returnDate,
  reason: purpose,
  startDate: startDate,
  level: isGraduation,
  quantity: quantity,
}),

    });
console.log({
  startDate,
  returnDate,
  purpose,
  level: isGraduation,
});

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Error submitting rental request");
    }

    toast({
      title: "Rental Request Submitted",
      description: `Your request for the ${tool.name} has been submitted for approval.`,
    });

    setPurpose("");
    setIsGraduation("");
   setStartDate(new Date());
setReturnDate(new Date(Date.now() + 86400000 * 7));
setQuantity(1);



  } catch (error) {
    toast({
      variant: "destructive",
      title: "Error",
      description: error.message || "Failed to submit rental request",
    });
  }
};




  if (tool.status !== "available") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Tool Unavailable</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This tool is currently {tool.status.toLowerCase()} and cannot be requested for rental.
            Please check back later or contact the lab manager for more information.
          </p>
        </CardContent>
      </Card>
    );
  }

  

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request Rental</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
       <div className="space-y-2">
  <Label htmlFor="start-date">Start Date</Label>
  <Popover>
    <PopoverTrigger asChild>
      <Button
        id="start-date"
        variant={"outline"}
        className={cn(
          "w-full justify-start text-left font-normal",
          !startDate && "text-muted-foreground"
        )}
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="w-auto p-0" align="start">
      <Calendar
        mode="single"
        selected={startDate}
        onSelect={setStartDate}
        initialFocus
        disabled={(date) => date < new Date()}
        className="p-3 pointer-events-auto"
      />
    </PopoverContent>
  </Popover>
</div>

            <div className="space-y-2">
  <Label htmlFor="return-date">Return Date</Label>
  <Popover>
    <PopoverTrigger asChild>
      <Button
        id="return-date"
        variant={"outline"}
        className={cn(
          "w-full justify-start text-left font-normal",
          !returnDate && "text-muted-foreground"
        )}
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {returnDate ? format(returnDate, "PPP") : <span>Pick a date</span>}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="w-auto p-0" align="start">
      <Calendar
        mode="single"
        selected={returnDate}
        onSelect={setReturnDate}
        initialFocus
        disabled={(date) => date < new Date()}
        className="p-3 pointer-events-auto"
      />
    </PopoverContent>
  </Popover>
</div>


          <div className="space-y-2">
            <Label htmlFor="purpose">Purpose for Rental</Label>
            <Textarea
              id="purpose"
              placeholder="Briefly describe how you will use this tool..."
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              required
              className="min-h-24"
            />
            
          </div>
           
          <div className="space-y-2">
  {/* <Label>Graduation Project</Label> */}
  <div className="space-y-2">
  <Label>Quantity</Label>
  <div className="flex items-center gap-2">
    <Button
      type="button"
      variant="outline"
      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
      disabled={quantity <= 1}
    >
      -
    </Button>
    <Input
      type="number"
      readOnly
      value={quantity}
      className="w-16 text-center"
    />
    <Button
      type="button"
      variant="outline"
      onClick={() => setQuantity(prev => Math.min(maxQuantity, prev + 1))}
      disabled={quantity >= maxQuantity}
    >
      +
    </Button>
  </div>
  <p className="text-sm text-muted-foreground">
    Quantity {maxQuantity}
  </p>
</div>

<div className="flex flex-col gap-2">
  <label htmlFor="graduation" className="text-sm font-medium text-balck-700">
    Select Level
  </label>
  <select
    id="graduation"
    name="graduation"
    value={isGraduation}
    onChange={(e) => setIsGraduation(e.target.value)}
    className="p-3 border rounded-lg bg-gray text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="">-- Select Level --</option>
    {/* <option value="Level 1">Level 1</option> */}
    <option value="Level 2">Level 1</option>
    <option value="Level 3">Level 2</option>  
    <option value="Level 4">Level 3</option>
    <option value="Graduation">Graduation</option>
  </select>
</div>



</div>

           
        </CardContent>
        
        <CardFooter>
          <Button type="submit" className="w-full" disabled={ !purpose}>
            Submit Rental Request
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default RentalForm;
