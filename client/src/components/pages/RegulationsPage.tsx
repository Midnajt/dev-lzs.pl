import { DocumentCenter } from "@/components/documents/DocumentCenter";

export function RegulationsPage() {
  return (
    <DocumentCenter
      titleKey="regulations.title"
      leadKey="regulations.lead"
      file="content/regulaminy.json"
      viewName="regulations"
      pageId="regulaminy"
    />
  );
}
