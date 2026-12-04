'use client'

import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

// Lexical nodes used by Payload richText
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";
import { LinkNode, AutoLinkNode } from "@lexical/link";
import { CodeNode } from "@lexical/code";
import { TableNode, TableCellNode, TableRowNode } from "@lexical/table";

type Props = {
  value: any; // Payload CMS lexical JSON
  className?: string;
  style?: React.CSSProperties;
};

function LoadEditorState({ value }: { value: any }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!value) return;

    try {
      // Payload already returns JSON object → pass directly
      const editorState = editor.parseEditorState(value);
      editor.setEditorState(editorState);
    } catch (err) {
      console.error("Invalid lexical state", err);
    }
  }, [value, editor]);

  return null;
}

export default function LexicalViewer({ value, className, style }: Props) {
  const initialConfig = {
    namespace: "PayloadLexicalViewer",
    editable: false,
    onError(error: Error) {
      console.error(error);
    },

    // 🔑 IMPORTANT: register nodes used in Payload richText
    nodes: [
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      LinkNode,
      AutoLinkNode,
      CodeNode,
      TableNode,
      TableCellNode,
      TableRowNode,
    ],
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <RichTextPlugin
        contentEditable={
          <ContentEditable
            className={className}
            style={style}
          />
        }
        placeholder={null}
        ErrorBoundary={LexicalErrorBoundary}
      />

      <HistoryPlugin />
      <LoadEditorState value={value} />
    </LexicalComposer>
  );
}