import { AppProductPage } from "@/components/AppProductPage";
import { useLocale } from "@/i18n/locale";
import { learningTreeContent } from "@/content/apps/learning-tree";

export default function LearningTree() {
  const { locale } = useLocale();
  return (
    <AppProductPage
      path="/learning-tree"
      productKey="learning-tree"
      overview={learningTreeContent.overview[locale]}
    />
  );
}
