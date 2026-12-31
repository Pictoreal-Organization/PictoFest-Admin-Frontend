import { useState } from "react";
import { toast } from "sonner";
import api from "@/app/api";
import { downloadCsv } from "@/utils/csv";
import { getErrorMessage } from "@/utils/getErrorMessage";

const EventRow = (props) => {
  const { event, index } = props;
  const [busy, setBusy] = useState(false);

  const handleExport = async () => {
    setBusy(true);
    try {
      const response = await api.get(`/dashboard/events/dataCSV/${event.id}`);
      const data = response.data?.data || [];
      if (data.length === 0) {
        toast.error("No data available to download");
        return;
      }
      const headers = Object.keys(data[0]);
      downloadCsv(
        event.name.split(" ").join("_") + "_Data.csv",
        headers,
        data.map((row) => headers.map((key) => row[key]))
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Export failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr>
      <td className="border border-1 border-black p-2">{index+1}</td>
      <td className="border border-1 border-black p-2">{event.id}</td>
      <td className="border border-1 border-black p-2">{event.name}</td>
      <td className="border border-1 border-black p-2">
        {event.event_category}
      </td>
      <td className="border border-1 border-black p-2">{event.event_code}</td>
      <td className="border border-1 border-black p-2">{event.price}</td>
      <td className="border border-1 border-black p-2">
        {event.registrations}
      </td>
      <td className="border border-1 border-black p-2">
        <button
          onClick={handleExport}
          disabled={busy}
          className="bg-gray-500 text-xs text-white rounded-lg p-2 disabled:opacity-60"
        >
          {busy ? "Preparing..." : "Download Data"}
        </button>
      </td>
    </tr>
  );
};

export default EventRow;
