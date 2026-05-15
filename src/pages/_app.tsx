import "@/styles/globals.css";
import type { AppProps } from "next/app";

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import 'react-datepicker/dist/react-datepicker.css'
import AdminLayout from "@/layouts/AdminLayout";
import { useRouter } from "next/router";


type ExtendedAppProps = AppProps & {
  Component: AppProps["Component"] & { title?: string };
};
export default function App({ Component, pageProps }: ExtendedAppProps) {
  const router = useRouter();

  const isAdminPortal = router.pathname.startsWith("/admin");

  // ✅ Get title from page or fall back
  const pageTitle = Component.title || "";

  return <>

    {isAdminPortal ? (
      <AdminLayout title={pageTitle}>
        <Component {...pageProps} />
      </AdminLayout>
    ) : (
      <Component {...pageProps} />
    )}
    <ToastContainer />

  </>




}
