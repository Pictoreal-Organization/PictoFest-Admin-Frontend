import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import api from "@/app/api";
import { getErrorMessage } from "@/utils/getErrorMessage";

// Loads a list. When the URL changes, the previous request is cancelled.
export default function useListData(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    api
      .get(url, { signal: controller.signal })
      .then((response) => setData(response.data.data))
      .catch((err) => {
        if (!axios.isCancel(err)) toast.error(getErrorMessage(err));
      });

    return () => controller.abort();
  }, [url]);

  return [data, setData];
}
