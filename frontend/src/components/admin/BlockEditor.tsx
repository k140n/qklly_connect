"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Copy,
  Plus,
  Trash2,
} from "lucide-react";
import { BLOCK_TEMPLATES, createBlockFromTemplate } from "@/lib/blockTemplates";
import type { CmsBlock, CmsBlockType } from "@/lib/types";

const TEXT_FIELDS = [
  "eyebrow",
  "headline",
  "heading",
  "subheadline",
  "description",
  "subtext",
  "title",
  "body",
  "placeholder",
  "cta_label",
  "rating_label",
] as const;

export default function BlockEditor({
  blocks,
  onChange,
}: {
  blocks: CmsBlock[];
  onChange: (next: CmsBlock[]) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(
    blocks[0]?.id ?? null
  );
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [jsonErrors, setJsonErrors] = useState<Record<string, string>>({});

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const duplicateBlock = (index: number) => {
    const source = blocks[index];
    const clone: CmsBlock = {
      id: `${source.type}-${Date.now().toString(36)}`,
      type: source.type,
      data: structuredClone(source.data),
    };
    const next = [...blocks];
    next.splice(index + 1, 0, clone);
    onChange(next);
    setExpandedId(clone.id);
  };

  const removeBlock = (index: number) => {
    const next = blocks.filter((_, i) => i !== index);
    onChange(next);
  };

  const addBlock = (type: CmsBlockType) => {
    const created = createBlockFromTemplate(type);
    onChange([...blocks, created]);
    setExpandedId(created.id);
    setShowAddMenu(false);
  };

  const updateBlockField = (index: number, key: string, value: unknown) => {
    const next = [...blocks];
    next[index] = {
      ...next[index],
      data: { ...next[index].data, [key]: value },
    };
    onChange(next);
  };

  const updateRawJson = (index: number, blockId: string, raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      setJsonErrors((prev) => {
        const copy = { ...prev };
        delete copy[blockId];
        return copy;
      });
      const next = [...blocks];
      next[index] = { ...next[index], data: parsed };
      onChange(next);
    } catch {
      setJsonErrors((prev) => ({
        ...prev,
        [blockId]: "Invalid JSON syntax — fix before saving.",
      }));
    }
  };

  return (
    <div className="space-y-4">
      {blocks.length === 0 && (
        <div className="bg-canvas border border-dashed border-black/15 rounded-2xl p-10 text-center text-sm text-muted">
          No sections yet. Click <strong>Add Section</strong> below to build this page.
        </div>
      )}

      {blocks.map((block, index) => {
        const isOpen = expandedId === block.id;
        const tpl = BLOCK_TEMPLATES.find((t) => t.type === block.type);
        const titlePreview =
          (block.data.headline as string) ||
          (block.data.heading as string) ||
          (block.data.title as string) ||
          block.id;

        const presentTextKeys = TEXT_FIELDS.filter(
          (k) => typeof block.data[k] === "string"
        );

        return (
          <div
            key={block.id}
            className="bg-canvas border border-black/10 rounded-2xl overflow-hidden"
          >
            <div className="px-4 py-3 flex items-center justify-between gap-3 bg-surface/60">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : block.id)}
                className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer"
              >
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 shrink-0 text-muted" />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0 text-muted" />
                )}
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-dark-pill text-white shrink-0">
                  {tpl?.label || block.type}
                </span>
                <span className="text-sm font-medium truncate">
                  {titlePreview}
                </span>
              </button>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveBlock(index, -1)}
                  disabled={index === 0}
                  title="Move up"
                  className="p-1.5 rounded-lg hover:bg-black/5 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveBlock(index, 1)}
                  disabled={index === blocks.length - 1}
                  title="Move down"
                  className="p-1.5 rounded-lg hover:bg-black/5 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => duplicateBlock(index)}
                  title="Duplicate section"
                  className="p-1.5 rounded-lg hover:bg-black/5 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(index)}
                  title="Delete section"
                  className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {isOpen && (
              <div className="p-5 space-y-4 border-t border-black/5">
                {presentTextKeys.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {presentTextKeys.map((key) => {
                      const val = String(block.data[key] ?? "");
                      const isLong =
                        key === "subheadline" ||
                        key === "description" ||
                        key === "subtext" ||
                        key === "body" ||
                        val.length > 90;
                      return (
                        <div
                          key={key}
                          className={isLong ? "md:col-span-2" : ""}
                        >
                          <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                            {key.replace(/_/g, " ")}
                          </label>
                          {isLong ? (
                            <textarea
                              rows={key === "body" ? 5 : 2}
                              value={val}
                              onChange={(e) =>
                                updateBlockField(index, key, e.target.value)
                              }
                              className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
                            />
                          ) : (
                            <input
                              type="text"
                              value={val}
                              onChange={(e) =>
                                updateBlockField(index, key, e.target.value)
                              }
                              className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dark-pill"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                    Full Section Data (JSON)
                  </label>
                  <textarea
                    rows={8}
                    defaultValue={JSON.stringify(block.data, null, 2)}
                    key={`${block.id}-${presentTextKeys.map((k) => block.data[k]).join("|")}`}
                    onBlur={(e) =>
                      updateRawJson(index, block.id, e.target.value)
                    }
                    className="w-full rounded-xl border border-black/15 px-3 py-2 font-mono text-xs bg-surface/50 focus:outline-none focus:ring-2 focus:ring-dark-pill"
                  />
                  {jsonErrors[block.id] && (
                    <p className="text-xs text-red-600 mt-1">
                      {jsonErrors[block.id]}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Add Section Picker */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowAddMenu((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-dark-pill text-white text-sm font-medium hover:opacity-90 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Section
        </button>

        {showAddMenu && (
          <div className="mt-3 bg-canvas border border-black/10 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 shadow-lg">
            {BLOCK_TEMPLATES.map((tpl) => (
              <button
                key={tpl.type}
                type="button"
                onClick={() => addBlock(tpl.type)}
                className="text-left p-3 rounded-xl border border-black/10 hover:border-dark-pill hover:bg-surface transition cursor-pointer"
              >
                <div className="text-sm font-semibold">{tpl.label}</div>
                <div className="text-xs text-muted mt-0.5">
                  {tpl.description}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

