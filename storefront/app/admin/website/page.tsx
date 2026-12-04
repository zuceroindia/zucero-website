import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminCMSEditor } from "@/components/admin-cms-editor";
import { AdminHeader } from "@/components/admin-header";
import { isCmsMerchant } from "@/lib/squargraph-control-cms-auth";
import styles from "../admin.module.css";

export const metadata: Metadata = {
  title: "Update Live Website | Zucero Admin",
  robots: { index: false, follow: false },
};

export default async function AdminWebsitePage() {
  if (!(await isCmsMerchant())) redirect("/account?redirect=/admin/website");

  return (
    <div data-admin-page="true">
      <AdminHeader />
      <main className={styles.shell}>
        <h1>Update Live Website</h1>
        <AdminCMSEditor />
      </main>
    </div>
  );
}
