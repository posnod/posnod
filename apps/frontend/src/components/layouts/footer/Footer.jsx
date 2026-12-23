import { Layout } from "@/components/layouts/Layout";
import Link from 'next/link';

export default function Footer({ children, size = "lg" }) {
  return (
    <footer className="w-full bg-transparent py-6">
      <Layout size={size}>
        {children || (
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
            <p className="text-body-sm text-center leading-relaxed">
              Dengan melanjutkan, anda menyetujui{" "}
              <Link href="/ketentuan" className="text-link">
                Ketentuan Layanan
              </Link>{" "}
              dan{" "}
              <Link href="/privasi" className="text-link">
                Kebijakan Privasi Posnod
              </Link>
              .
            </p>
          </div>
        )}
      </Layout>
    </footer>
  );
}