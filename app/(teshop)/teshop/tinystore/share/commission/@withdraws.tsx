import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import useSWR from "swr";

interface Withdraw {
  id: number;
  amount: number;
  status: number;
  crypto_type: string;
  crypto_address: string;
  created_at: number;
}

export default function Withdraws() {
  const axios = useAxios();
  const [records, setRecords] = useState<Withdraw[]>([]);
  const { data, isLoading } = useSWR<Result<Withdraw[]>>(
    "/api/commission/withdrawals",
    (url: string) =>
      axios()
        .then((ax) => ax.get(url))
        .then((res) => res.data)
  );

  return (
    <>
      {data?.data.map((withdraw) => (
        <div className="rounded-lg border py-2 px-4" key={withdraw.id}>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-400">提现编号 #{withdraw.id}</p>
              <p className="font-medium">
                {withdraw.crypto_type.toUpperCase()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold">-${withdraw.amount}</p>
              <p className="text-sm text-gray-400">
                {new Date(withdraw.created_at * 1000).toLocaleDateString(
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
    </>
  );
}
