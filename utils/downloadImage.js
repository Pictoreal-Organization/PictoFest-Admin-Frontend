import { toast } from "sonner";
import api from "@/app/api";
import { getErrorMessage } from "@/utils/getErrorMessage";

export const downloadImage = async (imageUrl) => {
  try {
    const response = await api.get("/dashboard/download", {
      params: { imageUrl },
      responseType: "blob",
    });

    const url = URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = imageUrl.split("?")[0].split("/").pop() || "download.jpg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  } catch (err) {
    toast.error(getErrorMessage(err, "Download failed"));
  }
};
