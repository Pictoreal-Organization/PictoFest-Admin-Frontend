import { useState } from "react";
import api from "@/app/api";
import { downloadImage } from "@/utils/downloadImage";
import { toast } from "sonner";
import { getErrorMessage } from "@/utils/getErrorMessage";
import Link from "next/link";
import { FaImage, FaDownload } from "react-icons/fa";

const UserEventRow = (props) => {
  const { userEvent, setUserEvents, index } = props;
  const [busy, setBusy] = useState(false);

  const handleAccept = async (e) => {
    e.preventDefault();
    setBusy(true);

    try {
      const response = await api.post(`/approval/approveimage`, {
        user_event_id: userEvent.id,
      });

      setUserEvents((prev) =>
        prev.map((item) => {
          if (item.id === userEvent.id) {
            return { ...item, image_approved: true };
          }
          return item;
        })
      );

      toast.success(response.data.message);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleReject = async (e) => {
    e.preventDefault();
    if (!window.confirm("Reject this image?")) return;
    setBusy(true);

    try {
      const response = await api.post(`/approval/rejectimage`, {
        user_event_id: userEvent.id,
      });

      setUserEvents((prev) =>
        prev.map((item) => {
          if (item.id === userEvent.id) {
            return { ...item, image_uploaded: false, image_link: null };
          }
          return item;
        })
      );

      toast.success(response.data.message);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr>
      <td className="border border-1 border-black p-2">{index + 1}</td>
      <td className="border border-1 border-black p-2">{userEvent.id}</td>
      <td className="border border-1 border-black p-2">
        {userEvent.first_name + " " + userEvent.last_name}
      </td>
      <td className="border border-1 border-black p-2">{userEvent.name}</td>
      <td className="border border-1 border-black p-2">
        {userEvent.image_uploaded ? "Uploaded" : "Not Uploaded"}
      </td>
      <td className="border border-1 border-black p-2">
        {userEvent.image_uploaded ? (
          <div className="flex justify-center items-center gap-3">
            <Link target="_blank" href={userEvent.image_link}>
              <FaImage />
            </Link>
            <button onClick={() => downloadImage(userEvent.image_link)} title="Download Image">
              <FaDownload />
            </button>
          </div>
        ) : (
          "NA"
        )}
      </td>
      <td className="border border-1 border-black p-2">
        {userEvent.image_approved ? (
          "APPROVED"
        ) : userEvent.image_uploaded ? (
          <div className="flex justify-center items-center gap-5">
            <button
              className="bg-green-500 px-2 py-1 rounded-md text-white disabled:opacity-60"
              disabled={busy}
              onClick={handleAccept}
            >
              Accept
            </button>
            <button
              className="bg-red-500 px-2 py-1 rounded-md text-white disabled:opacity-60"
              disabled={busy}
              onClick={handleReject}
            >
              Reject
            </button>
          </div>
        ) : (
          "NA"
        )}
      </td>
    </tr>
  );
};

export default UserEventRow;
