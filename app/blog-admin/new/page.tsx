import AdminPostEditor from "@/components/AdminPostEditor";
import { requireAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  await requireAdmin("/blog-admin/login");
  return <AdminPostEditor />;
}
