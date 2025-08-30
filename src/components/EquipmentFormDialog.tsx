import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Equipment } from "@/data/dummyData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Upload, Image } from "lucide-react";
type EquipmentFormValues = {
  name: string;
  description: string;
  category: string;
  notes: string;
  specifications: string;
  status: 'available' | 'rented' | 'maintenance';
  imageUrl: string;
  quantity: number;
};
interface EquipmentFormData {
  name: string;
  description: string;
  category: string;
  status:  'available' | 'rented' | 'maintenance'
  image: string;
  quantity: number;
}
export interface EquipmentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
onSubmit: (data: Equipment | EquipmentFormData) => Promise<void> | void;
  title: string;
  description?: string;
  equipment?: Equipment;
}


  export default function EquipmentFormDialog({
    open,
    onOpenChange,
    onSubmit,
    title,
    description,
    equipment,
  }: EquipmentFormDialogProps) {
  const { t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<string>("/placeholder.svg");

  const form = useForm<EquipmentFormValues>({
    defaultValues: {
      name: "",
      description: "",
      category: "",
      notes: "",
      specifications: "",
      status: "available",
      imageUrl: "/placeholder.svg",
      quantity: 1,
    },
  });

  useEffect(() => {
    if (equipment) {
      form.reset({
        name: equipment.name,
        description: equipment.description,
        category: equipment.category,
        notes: equipment.notes,
        status: equipment.status,
        imageUrl: equipment.imageUrl,
        quantity: equipment.quantity,
      });
    } else {
      form.reset({
        name: "",
        description: "",
        category: "",
        status: "available",
        notes: "",
        specifications: "",
        imageUrl: "/placeholder.svg",
        quantity: 1,
      });
    }
  }, [equipment, form, open]);
  useEffect(() => {
    if (equipment && equipment.imageUrl) {
      setSelectedPhoto(equipment.imageUrl);
    } else {
      setSelectedPhoto("/placeholder.svg");
    }
  }, [equipment]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "SSTRent");
      formData.append("cloud_name", "dlgzjfjlb");

      try {
        const res = await fetch("https://api.cloudinary.com/v1_1/dlgzjfjlb/image/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        const imageUrl = data.secure_url;
        console.log("Image uploaded to Cloudinary:", imageUrl);

        setSelectedPhoto(imageUrl);
        form.setValue("imageUrl", imageUrl);
      } catch (error) {
        console.error("Error uploading image to Cloudinary:", error);
      }
    }
  };

  const handleSubmit = async (values: EquipmentFormValues) => {
    try {
      const res = await fetch(`https://final-test-murex.vercel.app/api/update/${equipment._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

        },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Failed to add equipment");

      const data = await res.json();
      console.log("Tool added successfully:", data);


      onOpenChange(false);
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {/* <DialogDescription>{description}</DialogDescription> */}
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Name")}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={t("Enter here")} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Description")}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={t("Enter here")} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Category")}</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className="w-full p-2 border rounded-md bg-background text-foreground"
                    >
                      <option value="Structure">Structure</option>
                      <option value="Control">Control</option>
                      <option value="PCB">PCB</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Notes")}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={t("Enter here")} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Quantity")}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      {...field}
                      onChange={e => field.onChange(Math.max(1, parseInt(e.target.value) || 1))}
                      placeholder={t("Enter here")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          

            <div className="relative w-full h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden">
              <label htmlFor="equipment-photo-upload" className="w-full h-full cursor-pointer flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition">
                {selectedPhoto === "/placeholder.svg" ? (
                  <div className="text-center">
                    <Image className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="text-sm text-gray-500 mt-2">{t("UploadPhoto")}</p>
                  </div>
                ) : (
                  <img
                    src={selectedPhoto}
                    alt="Equipment"
                    className="object-cover w-full h-full"
                  />
                )}
                <input
                  id="equipment-photo-upload"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handlePhotoUpload}
                />
              </label>
            </div>


            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("equipment.status")}</FormLabel>
                  <FormControl>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      {...field}
                    >
                      <option value="Available">{t("Available")}</option>
                      <option value="In Use">{t("In Use")}</option>
                      <option value="Maintenance">{t("Maintenance")}</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit">{equipment ? t("Update") : t("Add")}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
