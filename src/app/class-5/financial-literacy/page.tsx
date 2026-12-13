import type { Metadata } from "next";
import FinancialLiteracyLesson from "../../financial-literacy-lesson";

export const metadata: Metadata = {
  title: "Financial Literacy | Class 5",
  description: "A practical, activity-filled introduction to money for Class 5.",
};

export default function FinancialLiteracyPage() {
  return <FinancialLiteracyLesson />;
}
