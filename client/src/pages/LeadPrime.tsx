import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { leadprimeContent } from "@/content/apps/leadprime";

export default function LeadPrime() {
  const { locale } = useLocale();
  return (
    <AppProductPage path="/leadprime" productKey="leadprime" overview={leadprimeContent.overview[locale]} />
  );
}
