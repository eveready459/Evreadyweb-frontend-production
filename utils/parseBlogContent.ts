// utils/parseBlogContent.ts

interface BlogContentJSON {
  root: {
    children: {
      children: {
        text?: string;
        type?: string;
      }[];
    }[];
  };
}

export const parseBlogContent = (apiContent: BlogContentJSON): string => {
  if (!apiContent?.root?.children) return "";

  let html = "";

  apiContent.root.children.forEach((block) => {
    block.children?.forEach((child) => {
      if (typeof child.text === "string") {
        html += child.text;
      }

      if (child.type === "linebreak") {
        html += "<br />";
      }
    });
  });

  return html;
};
