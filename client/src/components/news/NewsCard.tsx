import { HashLink } from "@/components/layout/HashLink";
import { formatIsoDate } from "@/lib/documents";
import { viewHref } from "@/lib/hash-view";
import type { NewsItem } from "@/lib/news";

export function NewsCard({ item, headingLevel = 2 }: { item: NewsItem; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="news-card">
      {item.thumb ? (
        <img className="news-card__image" src={item.thumb} alt="" loading="lazy" decoding="async" />
      ) : null}
      <div className="news-card__body">
        <time className="news-card__date" dateTime={item.date}>
          {formatIsoDate(item.date)}
        </time>
        <Heading className="news-card__title">
          <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}>
            {item.title}
          </HashLink>
        </Heading>
        {item.excerpt ? <p className="news-card__excerpt">{item.excerpt}</p> : null}
      </div>
    </article>
  );
}
