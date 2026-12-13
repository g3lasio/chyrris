import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { licenseprimeContent } from "@/content/apps/licenseprime";

export default function LicensePrime() {
  const { locale } = useLocale();
  return (
    <AppProductPage
      path="/licenseprime"
      productKey="licenseprime"
      overview={licenseprimeContent.overview[locale]}
    />
  );
}
