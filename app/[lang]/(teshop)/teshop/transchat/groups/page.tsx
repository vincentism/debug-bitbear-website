"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";
import { AlertCircle, ChevronRight, Plus } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";

interface Group {
  id: number;
  name: string;
  avatar: string;
}

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  var data: Group[] = [
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManMK2",
      id: -123123123,
    },
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManM2K2xx",
      id: -1231232123,
    },
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManM2K2xx",
      id: -1231232123,
    },
  ];

  useEffect(() => {
    // 模拟从后端获取数据
    const fetchGroups = async () => {
      try {
        // 这里应替换为实际的API调用
        // const response = await fetch("/api/groups");
        // const data = await response.json();
        setGroups(data);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">加载中...</div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">我的群聊</h1>
        <Button variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" /> 关联群聊
        </Button>
      </div>

      {!loading && groups.length === 0 && (
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>
            您还没有关联任何群聊。点击右上角的「关联群聊」按钮来添加新的群聊。
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {groups.map((group) => (
          <li key={group.id}>
            <Link
              href={`/group/${group.id}`}
              className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <img
                src={group.avatar}
                alt={`${group.name} avatar`}
                width={50}
                height={50}
                className="rounded-full"
              />
              <span className="flex-grow ml-4 text-lg">{group.name}</span>
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// export default function Page() {
//   var data = [
//     {
//       avatar: "IR",
//       name: "IronManMK2",
//       id: -123123123,
//     },
//     {
//       avatar: "IR",
//       name: "IronManM2K2xx",
//       id: -1231232123,
//     },
//   ];

//   const bindGroupButton = (
//     <div className="fixed bottom-0 left-0 w-full bg-background px-4 py-2 shadow-lg">
//       <Button className="w-full" onClick={() => {}}>
//         <PlusIcon />
//         {i18n.t("common_add_group")}
//       </Button>
//     </div>
//   );

//   if (data.length == 0) {
//     return (
//       <div className="flex items-center justify-center h-full mt-4">
//         <div className="flex flex-col items-center space-y-4 text-center">
//           <BellIcon className="h-12 w-12 text-muted-foreground" />
//           <h3 className="text-lg font-semibold">
//             {i18n.t("common_no_groups_available")}
//           </h3>
//           <p className="text-muted-foreground">
//             {i18n.t("common_no_groups_added")}
//           </p>
//           {bindGroupButton}
//         </div>
//       </div>
//     );
//   }

//   const list = data.map((item) => (
//     <a
//       key={item.id}
//       className="w-full rounded-xl border bg-card text-card-foreground shadow p-2 hover:bg-slate-300/20 flex items-center justify-between"
//     >
//       <div className="flex items-center space-x-4">
//         <Avatar>
//           <AvatarImage src="/placeholder-user.jpg" />
//           <AvatarFallback>{item.avatar}</AvatarFallback>
//         </Avatar>
//         <span className="text-lg font-semibold">{item.name}</span>
//       </div>
//       <ChevronRightIcon className="h-6 w-6 text-muted-foreground" />
//     </a>
//   ));

//   return (
//     <section className="w-full py-4 md:py-24 lg:py-32">
//       <div className="container px-4 md:px-6">
//         <div className="grid gap-4">{list}</div>
//         {bindGroupButton}
//       </div>
//     </section>
//   );
// }

// function ChevronRightIcon(props) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="m9 18 6-6-6-6" />
//     </svg>
//   );
// }
