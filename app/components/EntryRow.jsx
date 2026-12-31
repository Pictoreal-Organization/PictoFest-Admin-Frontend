import { FaImage, FaDownload } from "react-icons/fa";
import { downloadImage } from "@/utils/downloadImage";
import Link from "next/link";

const EntryRow = (props) => {
  const { entry, index } = props;

  return (
    <tr>
      <td className="border border-1 border-black p-2">{index + 1}</td>
      <td className="border border-1 border-black p-2">{entry.id}</td>
      <td className="border border-1 border-black p-2">{entry.ticket_id}</td>
      <td className="border border-1 border-black p-2">
        {entry.fk_user_event}
      </td>
      <td className="border border-1 border-black p-2">
        {entry.first_name + " " + entry.last_name}
      </td>
      <td className="border border-1 border-black p-2">{entry.event_code}</td>
      <td className="border border-1 border-black p-2">
        <div className="flex justify-center items-center gap-3">
          <Link target="_blank" href={entry.image_link}>
            <FaImage />
          </Link>
          <button onClick={() => downloadImage(entry.image_link)} title="Download Image">
            <FaDownload />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default EntryRow;
