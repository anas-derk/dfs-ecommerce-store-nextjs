/**
 * 1. البحث عن تصنيف محدد بالاسم أو المعرّف (ID) باستخدام خوارزمية DFS
 * تُرجع العقدة المطلوبة مع سجل خطوات البحث بالعمق (visitedOrder).
 */
export function findCategoryByNameOrId(root, query) {
  const normalized = (query || "").trim().toLowerCase();
  if (!normalized) return null;

  const visitedOrder = [];

  function dfs(node) {
    visitedOrder.push({ id: node.id, name: node.name });

    if (
      node.id.toLowerCase() === normalized ||
      node.name.toLowerCase().includes(normalized)
    ) {
      return node;
    }

    for (const child of node.children || []) {
      const found = dfs(child);
      if (found) return found;
    }
    return null;
  }

  const match = dfs(root);
  return match ? { category: match, visitedOrder } : null;
}

/**
 * 2. بناء مسار التنقل (Breadcrumbs) من الجذر حتى التصنيف الحالي عبر DFS
 * مثال: الرئيسية > ملابس > رجالية > أحذية رياضية
 */
export function getCategoryBreadcrumbs(root, targetId) {
  function dfs(node, path) {
    const nextPath = [...path, { id: node.id, name: node.name }];
    if (node.id === targetId) {
      return nextPath;
    }
    for (const child of node.children || []) {
      const result = dfs(child, nextPath);
      if (result) return result;
    }
    return null;
  }

  return dfs(root, []) || [{ id: root.id, name: root.name }];
}

/**
 * 3. جمع كل المعرّفات الفرعية تحت تصنيف رئيسي واحد عبر DFS
 * عند فتح قسم عام مثل "أجهزة منزلية"، تُجمع كل المعرّفات الفرعية تحته لعرض منتجاتها دفعة واحدة.
 */
export function collectSubtreeCategoryIds(root, targetId) {
  function findNode(node) {
    if (node.id === targetId) return node;
    for (const child of node.children || []) {
      const found = findNode(child);
      if (found) return found;
    }
    return null;
  }

  const startNode = findNode(root);
  if (!startNode) return [];

  const collectedIds = [];
  function collectDfs(node) {
    collectedIds.push(node.id);
    for (const child of node.children || []) {
      collectDfs(child);
    }
  }

  collectDfs(startNode);
  return collectedIds;
}

/**
 * دالة مساعدة لتحويل الشجرة إلى قائمة مسطحة لاقتراحات البحث السريع
 */
export function flattenCategories(root) {
  const list = [];
  function dfs(node, depth) {
    list.push({ id: node.id, name: node.name, depth, icon: node.icon });
    for (const child of node.children || []) {
      dfs(child, depth + 1);
    }
  }
  dfs(root, 0);
  return list;
}
