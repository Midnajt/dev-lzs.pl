import { StubPage } from "@/components/pages/StubPage";
import { findPage } from "@/config/pages";
import { useHashView } from "@/lib/hash-view";

export function GalleriesPage() {
  const { view } = useHashView();
  const entry = view.pageId ? findPage(view.pageId) : undefined;
  return <StubPage titleKey={entry?.titleKey ?? "galleries.title"} />;
}
