// import { useState } from "react";
// import { useRecordContext } from "react-admin";

// const TruncatedUrlField = ({ source }: { source: string }) => {
//   const record = useRecordContext();
//   const [expanded, setExpanded] = useState(false);

//   if (!record) return null;
//   const url: string = record[source];

//   if (!url) return null;

//   const display = expanded ? url : url.slice(0, 20) + "...";

//   return (
//     <span
//       style={{ cursor: "pointer", color: "blue" }}
//       onClick={() => setExpanded(!expanded)}
//       title={url} // shows full url on hover
//     >
//       {display}
//     </span>
//   );
// };


// export default TruncatedUrlField;


"use client";

import { useState } from "react";
import { useRecordContext } from "react-admin";

type Props = {
  source: string;
};

const TruncatedUrlField = ({ source }: Props) => {
  const record = useRecordContext();
  const [expanded, setExpanded] = useState(false);

  if (!record) return null;

  const url = record[source] as string | undefined;
  if (!url) return <span style={{ color: "gray" }}>No URL</span>;

  const display = expanded
    ? url
    : url.length > 30
    ? url.slice(0, 30) + "..."
    : url;

  return (
    <span
      style={{ cursor: "pointer", color: "blue" }}
      onClick={() => setExpanded(!expanded)}
      title={url} // shows full url on hover
    >
      {display}
    </span>
  );
};

export default TruncatedUrlField;
