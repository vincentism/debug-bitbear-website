import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import Link from "next/link";

const products = [
  {
    name: "TinyStore",
    href: "https://t.me/TinyTelegramStoreBot",
    description: "将您的账户升级成 Telegram Premium 会员",
    avatar:
      "https://cdn5.cdn-telegram.org/file/mKLoro46Hs0LXgNmxwAFrT8GHcTESrydz0IsC8n77PgnyOPcm_LTF4iOkxqh4RrKCdsxtbF8XxtxBy01-m9GpDWpLrL_Sj6_MnnvkB8UiHyWypc0IXdpLooR6N33mV5QceClj6WGHSjsfU2t13ysRekTsIU-N3anWTREaTjcRIcQjrdaRVRC2V2TcC8Hg56A_jBYgJFdf8zvVtbiiDdasehKbDx2ofi2sIabfLsp_bhgUlExppS4kXM6QC9Wb8l6svAUEi7U478Slt3C7wM7Vd4iNp-zqgRs3wglrxd_dFGZ8-fn8dTOr3rfhvcxhHw1ijWihQaSRAGAXUtJaU6N6A.jpg",
  },
  {
    name: "OpenGPT",
    href: "https://t.me/iask_chatgpt_bot",
    description: "你的私人 ChatGPT AI 助手，解答你的所有问题",
    avatar:
      "https://cdn5.cdn-telegram.org/file/tUJQSXnEyyvK0qjSMDaMteG_1Nd9rGqEeDExDjWzZrvQhv_kqid1RgoikyTCsXeQid1B6AvD2PGp7Bakg6NkvIq1K0SioIR6FVfK-5UmU9HSMr5c685wUtyqpc48nOS5omG0NJ0DxsPkZC2A3260QZZ2JcyScnM3Ahl_f3aree9rJ6ISliaMj8dhEltSymlNln5ZEEGfXmJ_z6qDl_v42f0hvcffUUo0jR8fcH9YPN5nkpkh-sgOvAl06Gj6YW5bHBP3rvrkhgsK96XfCs9czml81ne8AB11MiCiG-SKUhPMC-CxLYlICzFXkA6GHSvSTS_pKUCje_do-bqlklDVIQ.jpg",
  },
];

export default function Products() {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-bold mb-2">More bot products</h2>

      {products.map((product) => (
        <Card key={product.name} className="">
          <CardContent className="flex flex-col p-2">
            <div className="flex items-center">
              <Avatar className="h-14 w-14 mr-4">
                <AvatarImage src={product.avatar} alt={product.name} />
                <AvatarFallback>{product.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <Link
                  href={product.href}
                  className="text-lg font-medium hover:underline"
                >
                  {product.name}
                </Link>
                <p className="text-sm text-gray-500">{product.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
