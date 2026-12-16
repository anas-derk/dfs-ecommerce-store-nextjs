"use client";

import { useMemo, useState } from "react";
import { CATEGORY_TREE, PRODUCTS } from "@/data/storeData";
import {
  collectSubtreeCategoryIds,
  findCategoryByNameOrId,
  flattenCategories,
  getCategoryBreadcrumbs,
} from "@/lib/dfsStore";

function CategoryTreeItem({ node, activeId, onSelect, expandedIds, onToggle }) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const isActive = activeId === node.id;

  return (
    <div className="tree-item-wrap">
      <div className={`tree-row ${isActive ? "is-active" : ""}`}>
        {hasChildren ? (
          <button
            type="button"
            className="tree-toggle"
            onClick={() => onToggle(node.id)}
            aria-label={isExpanded ? "طي القسم" : "توسيع القسم"}
          >
            {isExpanded ? "▾" : "◂"}
          </button>
        ) : (
          <span className="tree-dot">•</span>
        )}
        <button
          type="button"
          className="tree-label-btn"
          onClick={() => onSelect(node.id)}
        >
          <span>{node.icon}</span>
          <span>{node.name}</span>
          <span className="tree-id-tag">{node.id}</span>
        </button>
      </div>
      {hasChildren && isExpanded && (
        <div className="tree-children">
          {node.children.map((child) => (
            <CategoryTreeItem
              key={child.id}
              node={child}
              activeId={activeId}
              onSelect={onSelect}
              expandedIds={expandedIds}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function StoreFront() {
  const [activeCategoryId, setActiveCategoryId] = useState("cat-root");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTrace, setSearchTrace] = useState(null);
  const [searchError, setSearchError] = useState("");
  const [expandedIds, setExpandedIds] = useState(
    () =>
      new Set([
        "cat-root",
        "cat-electronics",
        "cat-smartphones",
        "cat-android",
        "cat-clothing",
        "cat-men",
        "cat-appliances",
      ])
  );

  const allCategories = useMemo(() => flattenCategories(CATEGORY_TREE), []);

  const breadcrumbs = useMemo(
    () => getCategoryBreadcrumbs(CATEGORY_TREE, activeCategoryId),
    [activeCategoryId]
  );

  const subtreeIds = useMemo(
    () => collectSubtreeCategoryIds(CATEGORY_TREE, activeCategoryId),
    [activeCategoryId]
  );

  const visibleProducts = useMemo(() => {
    const idSet = new Set(subtreeIds);
    return PRODUCTS.filter((p) => idSet.has(p.categoryId));
  }, [subtreeIds]);

  const currentCategory = breadcrumbs[breadcrumbs.length - 1];

  const handleSelectCategory = (categoryId) => {
    setActiveCategoryId(categoryId);
    setSearchError("");
    // Auto-expand all ancestors in the breadcrumb path
    const path = getCategoryBreadcrumbs(CATEGORY_TREE, categoryId);
    setExpandedIds((prev) => {
      const next = new Set(prev);
      path.forEach((item) => next.add(item.id));
      return next;
    });
  };

  const handleToggleExpand = (categoryId) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) next.delete(categoryId);
      else next.add(categoryId);
      return next;
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const res = findCategoryByNameOrId(CATEGORY_TREE, searchQuery);
    if (!res) {
      setSearchError(`لم يتم العثور على تصنيف يطابق "${searchQuery}"`);
      setSearchTrace(null);
      return;
    }
    setSearchError("");
    setSearchTrace(res.visitedOrder);
    handleSelectCategory(res.category.id);
  };

  return (
    <div className="store-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => handleSelectCategory("cat-root")}>
            <span className="brand-logo">🛍️</span>
            <div>
              <strong>متجر آفاق الإلكتروني</strong>
              <small>تصفح ذكي بشجرة التصنيفات (DFS)</small>
            </div>
          </div>

          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن تصنيف بالاسم أو المعرّف (مثال: أحذية رياضية أو cat-samsung)..."
              list="category-suggestions"
            />
            <datalist id="category-suggestions">
              {allCategories.map((c) => (
                <option key={c.id} value={c.name} />
              ))}
              {allCategories.map((c) => (
                <option key={`${c.id}-id`} value={c.id} />
              ))}
            </datalist>
            <button type="submit" className="btn btn-primary">
              بحث DFS
            </button>
          </form>

        </div>
      </header>

      <div className="store-body">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>شجرة التصنيفات</h2>
            <span className="hint-pill">انقر للتصفح</span>
          </div>
          <CategoryTreeItem
            node={CATEGORY_TREE}
            activeId={activeCategoryId}
            onSelect={handleSelectCategory}
            expandedIds={expandedIds}
            onToggle={handleToggleExpand}
          />
        </aside>

        <main className="main-content">
          {/* Breadcrumbs */}
          <nav className="breadcrumbs-bar" aria-label="مسار التنقل">
            <span className="bc-label">مسار التنقل (Breadcrumbs):</span>
            <div className="bc-items">
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.id} className="bc-segment">
                  {idx > 0 && <span className="bc-sep">&gt;</span>}
                  <button
                    type="button"
                    className={`bc-link ${
                      idx === breadcrumbs.length - 1 ? "is-current" : ""
                    }`}
                    onClick={() => handleSelectCategory(crumb.id)}
                  >
                    {crumb.name}
                  </button>
                </span>
              ))}
            </div>
          </nav>

          {searchError && <div className="alert-error">{searchError}</div>}

          {/* DFS Inspector Banner */}
          <section className="dfs-inspector">
            <div className="inspector-row">
              <div>
                <strong>القسم الحالي:</strong> {currentCategory?.name}{" "}
                <code>{currentCategory?.id}</code>
              </div>
              <div>
                <strong>عدد المنتجات المجمّعة:</strong> {visibleProducts.length} منتج
              </div>
            </div>
            <div className="inspector-ids">
              <span>المعرّفات الفرعية المُجمّعة عبر DFS:</span>
              <div className="chips-wrap">
                {subtreeIds.map((id) => (
                  <span key={id} className="id-chip">
                    {id}
                  </span>
                ))}
              </div>
            </div>
            {searchTrace && (
              <div className="inspector-ids">
                <span>مسار البحث للوصول للهدف ({searchTrace.length} خطوات):</span>
                <div className="chips-wrap">
                  {searchTrace.map((step, i) => (
                    <span key={`${step.id}-${i}`} className="trace-chip">
                      {i + 1}. {step.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Quick Subcategory Pills */}
          <section className="quick-filters">
            <span>أقسام سريعة للتجربة:</span>
            {[
              { id: "cat-appliances", label: "أجهزة منزلية (تجميع فرعي)" },
              { id: "cat-sneakers", label: "أحذية رياضية" },
              { id: "cat-samsung", label: "سامسونج" },
              { id: "cat-clothing", label: "كل الملابس" },
            ].map((q) => (
              <button
                key={q.id}
                type="button"
                className={`quick-pill ${activeCategoryId === q.id ? "active" : ""}`}
                onClick={() => handleSelectCategory(q.id)}
              >
                {q.label}
              </button>
            ))}
          </section>

          {/* Products Grid */}
          <section className="products-grid">
            {visibleProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-visual">
                  <span className="product-emoji">{product.emoji}</span>
                  <span className="product-badge">{product.badge}</span>
                </div>
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p>{product.desc}</p>
                  <div className="product-meta">
                    <span className="product-price">${product.price}</span>
                    <span className="product-rating">★ {product.rating}</span>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
