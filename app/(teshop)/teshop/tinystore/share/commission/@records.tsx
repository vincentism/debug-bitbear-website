import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import useSWR from "swr";

interface Record {
  id: number;
  amount: number;
  subject: string;
  created_at: number;
}

export default function Records() {
  const axios = useAxios();
  const [records, setRecords] = useState<Record[]>([]);
  const { data, isLoading } = useSWR<Result<Record[]>>(
    "/api/commission/records",
    (url: string) =>
      axios()
        .then((ax) => ax.get(url))
        .then((res) => res.data)
  );

  return (
    <>
      {data?.data.map((record) => (
        <div className="rounded-lg border py-2 px-4" key={record.id}>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-lg font-bold">{record.subject}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold">+${record.amount}</p>
              <p className="text-sm text-gray-400">
                {new Date(record.created_at * 1000).toLocaleDateString(
                  "zh-CN",
                  {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  }
                )}
              </p>
            </div>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="flex justify-center py-4">
          <LoaderCircle className="h-4 w-4 animate-spin" />
        </div>
      )}
    </>
  );
}
