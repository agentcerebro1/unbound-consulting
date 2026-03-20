"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost, ContentType } from "@/types/blog";
import { formatDate } from "@/lib/utils";

type DateFilter = "30d" | "12m" | "all";
type TypeFilter = "all" | ContentType;

interface ContentHubClientProps {
  items: BlogPost[];
}

function withinDateRange(date: string, filter: DateFilter) {
  if (filter === "all") return true;

  const itemDate = new Date(date).getTime();
  const now = Date.now();
  const day = 1000 * 60 * 60 * 24;

  if (filter === "30d") return now - itemDate <= 30 * day;
  if (filter === "12m") return now - itemDate <= 365 * day;

  return true;
}

function matchesSearch(item: BlogPost, query: string) {
  const haystack = [
    item.title,
    item.excerpt,
    item.category,
    item.author,
    item.clientName,
    item.clientTitle,
    item.company,
    item.source
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

function typeLabel(type: ContentType) {
  if (type === "blog") return "Blog";
  if (type === "testimonial") return "Testimonial";
  return "News";
}

export function ContentHubClient({ items }: ContentHubClientProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesType = typeFilter === "all" || item.contentType === typeFilter;
      const matchesDate = withinDateRange(item.date, dateFilter);
      const matchesQuery = search.trim() === "" || matchesSearch(item, search);

      return matchesType && matchesDate && matchesQuery;
    });
  }, [items, search, typeFilter, dateFilter]);

  return (
    <div className="mt-12 space-y-8">
      <div className="rounded-3xl border border-[#D9E2F0] bg-white p-6 shadow-[0_10px_30px_rgba(31,42,120,0.05)]">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <label htmlFor="search" className="mb-2 block text-sm font-medium text-[#111827]">
              Search
            </label>
            <input
              id="search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts, testimonials, or news"
              className="w-full rounded-xl border border-[#D9E2F0] bg-[#F8FBFF] px-4 py-3 text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-[#1F2A78]"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-[#111827]">Content type</p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all", label: "All" },
                { value: "blog", label: "Blog" },
                { value: "testimonial", label: "Testimonials" },
                { value: "news", label: "News" }
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTypeFilter(option.value as TypeFilter)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    typeFilter === option.value
                      ? "bg-[#1F2A78] text-white"
                      : "border border-[#D9E2F0] bg-white text-slate-700 hover:border-[#1F2A78] hover:text-[#1F2A78]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-[#111827]">Date range</p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "30d", label: "Last 30 days" },
                { value: "12m", label: "Last 12 months" },
                { value: "all", label: "All time" }
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setDateFilter(option.value as DateFilter)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    dateFilter === option.value
                      ? "bg-[#1F2A78] text-white"
                      : "border border-[#D9E2F0] bg-white text-slate-700 hover:border-[#1F2A78] hover:text-[#1F2A78]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-500">
          Showing <span className="font-medium text-[#111827]">{filteredItems.length}</span> item{filteredItems.length === 1 ? "" : "s"}
        </p>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-[#D9E2F0] bg-white p-10 text-center shadow-[0_10px_30px_rgba(31,42,120,0.05)]">
          <h3 className="text-xl font-semibold text-[#111827]">No matching content found</h3>
          <p className="mt-3 text-slate-600">
            Try a different search term or switch the filters
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            if (item.contentType === "testimonial") {
              return (
                <article
                  key={item.slug}
                  className="rounded-2xl border border-[#D9E2F0] bg-white p-6 shadow-[0_8px_24px_rgba(31,42,120,0.05)]"
                >
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F2A78]">
                    Testimonial
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-slate-600">
                    “{item.excerpt}”
                  </p>
                  {(item.clientName || item.company) && (
                    <div className="mt-6 border-t border-[#D9E2F0] pt-4">
                      {item.clientName ? (
                        <p className="font-medium text-[#111827]">{item.clientName}</p>
                      ) : null}
                      <p className="text-sm text-slate-500">
                        {[item.clientTitle, item.company].filter(Boolean).join(", ")}
                      </p>
                    </div>
                  )}
                </article>
              );
            }

            if (item.contentType === "news") {
              return (
                <article
                  key={item.slug}
                  className="rounded-2xl border border-[#D9E2F0] bg-white p-6 shadow-[0_8px_24px_rgba(31,42,120,0.05)]"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-slate-500">
                    <span>News</span>
                    <span className="h-1 w-1 rounded-full bg-slate-400" />
                    <span>{formatDate(item.date)}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-8 text-slate-600">{item.excerpt}</p>
                  {item.source ? (
                    <p className="mt-4 text-sm text-slate-500">Source: {item.source}</p>
                  ) : null}
                  {item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex text-sm font-medium text-[#1F2A78] hover:text-[#173A70]"
                    >
                      View source →
                    </a>
                  ) : (
                    <Link
                      href={`/blog/${item.slug}`}
                      className="mt-5 inline-flex text-sm font-medium text-[#1F2A78] hover:text-[#173A70]"
                    >
                      Read update →
                    </Link>
                  )}
                </article>
              );
            }

            return (
              <article
                key={item.slug}
                className="rounded-2xl border border-[#D9E2F0] bg-white p-6 shadow-[0_8px_24px_rgba(31,42,120,0.05)] transition hover:border-[#1F2A78]/30 hover:shadow-[0_14px_32px_rgba(31,42,120,0.10)]"
              >
                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-slate-500">
                  <span>{item.category}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-400" />
                  <span>{formatDate(item.date)}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[#111827]">
                  <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-8 text-slate-600">{item.excerpt}</p>
                <Link
                  href={`/blog/${item.slug}`}
                  className="mt-5 inline-flex text-sm font-medium text-[#1F2A78] hover:text-[#173A70]"
                >
                  Read post →
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
