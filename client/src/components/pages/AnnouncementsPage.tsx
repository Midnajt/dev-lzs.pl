import { DocumentCenter } from "@/components/documents/DocumentCenter";

export function AnnouncementsPage() {
  return (
    <DocumentCenter
      titleKey="announcements.title"
      leadKey="announcements.lead"
      file="content/komunikaty.json"
      viewName="announcements"
      pageId="komunikaty"
    />
  );
}
