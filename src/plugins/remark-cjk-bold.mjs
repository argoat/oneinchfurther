/**
 * Remark plugin to fix CommonMark's CJK emphasis limitation where `**` adjacent
 * to Chinese punctuation (e.g. 中文**「引号」**中文 or 中文**“引号”**中文) fails
 * to parse into <strong>.
 */
export default function remarkCjkBold() {
  function transformNode(node) {
    if (!node || !Array.isArray(node.children)) return;
    if (node.type === 'code' || node.type === 'inlineCode') return;

    // Pass 1: paired **...** within a single text node
    const nextChildren = [];
    for (const child of node.children) {
      if (child.type === 'text' && child.value.includes('**')) {
        const regex = /\*\*(?!\s)([^*\n]+?)(?<!\s)\*\*/g;
        let lastIndex = 0;
        let match;
        while ((match = regex.exec(child.value)) !== null) {
          if (match.index > lastIndex) {
            nextChildren.push({
              type: 'text',
              value: child.value.slice(lastIndex, match.index),
            });
          }
          nextChildren.push({
            type: 'strong',
            children: [{ type: 'text', value: match[1] }],
          });
          lastIndex = regex.lastIndex;
        }
        if (lastIndex === 0) {
          nextChildren.push(child);
        } else if (lastIndex < child.value.length) {
          nextChildren.push({
            type: 'text',
            value: child.value.slice(lastIndex),
          });
        }
      } else {
        nextChildren.push(child);
      }
    }

    // Pass 2: paired **...** spanning across inline nodes (e.g. inlineCode / link)
    const finalChildren = [];
    let i = 0;
    while (i < nextChildren.length) {
      const cur = nextChildren[i];
      if (cur.type === 'text' && cur.value.includes('**')) {
        const openIdx = cur.value.indexOf('**');
        let closeChildIdx = -1;
        let closePos = -1;
        for (let j = i + 1; j < nextChildren.length; j++) {
          if (
            nextChildren[j].type === 'text' &&
            nextChildren[j].value.includes('**')
          ) {
            closeChildIdx = j;
            closePos = nextChildren[j].value.indexOf('**');
            break;
          }
        }
        if (closeChildIdx !== -1) {
          const before = cur.value.slice(0, openIdx);
          const afterOpen = cur.value.slice(openIdx + 2);
          if (before) finalChildren.push({ type: 'text', value: before });

          const strongChildren = [];
          if (afterOpen) strongChildren.push({ type: 'text', value: afterOpen });
          for (let k = i + 1; k < closeChildIdx; k++) {
            strongChildren.push(nextChildren[k]);
          }
          const closeNode = nextChildren[closeChildIdx];
          const beforeClose = closeNode.value.slice(0, closePos);
          const afterClose = closeNode.value.slice(closePos + 2);
          if (beforeClose) {
            strongChildren.push({ type: 'text', value: beforeClose });
          }

          finalChildren.push({ type: 'strong', children: strongChildren });
          if (afterClose) {
            nextChildren[closeChildIdx] = { type: 'text', value: afterClose };
            i = closeChildIdx;
            continue;
          } else {
            i = closeChildIdx + 1;
            continue;
          }
        }
      }
      finalChildren.push(cur);
      i++;
    }

    node.children = finalChildren;
    for (const child of node.children) {
      transformNode(child);
    }
  }

  return (tree) => {
    transformNode(tree);
  };
}
