import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Folder,
  FolderOpen,
  FileText,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

interface FileNode {
  name: string;
  type: "file" | "directory";
  children?: FileNode[];
  content?: string;
  highlight?: boolean;
}

interface FileTreeProps {
  root: FileNode;
  title?: string;
  onFileClick?: (file: FileNode) => void;
}

function TreeNode({
  node,
  depth = 0,
  onFileClick,
}: {
  node: FileNode;
  depth?: number;
  onFileClick?: (file: FileNode) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const isDirectory = node.type === "directory";

  const handleClick = () => {
    if (isDirectory) {
      setIsOpen(!isOpen);
    } else if (onFileClick) {
      onFileClick(node);
    }
  };

  return (
    <div>
      <motion.div
        className={`
          flex items-center gap-1 py-1 px-2 rounded cursor-pointer
          hover:bg-[var(--color-bg-tertiary)] transition-colors
          ${
            node.highlight
              ? "bg-[var(--color-accent-green)]/20 border-l-2 border-[var(--color-accent-green)]"
              : ""
          }
        `}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={handleClick}
        whileHover={{ x: 2 }}
      >
        {isDirectory && (
          <span className="text-[var(--color-text-secondary)]">
            {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        )}
        {!isDirectory && <span className="w-[14px]" />}

        {isDirectory ? (
          isOpen ? (
            <FolderOpen size={16} className="text-[var(--color-accent-blue)]" />
          ) : (
            <Folder size={16} className="text-[var(--color-accent-blue)]" />
          )
        ) : (
          <FileText size={16} className="text-[var(--color-text-secondary)]" />
        )}

        <span
          className={`text-sm ${
            node.highlight
              ? "text-[var(--color-accent-green)] font-medium"
              : "text-[var(--color-text-primary)]"
          }`}
        >
          {node.name}
        </span>
      </motion.div>

      <AnimatePresence>
        {isDirectory && isOpen && node.children && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {node.children.map((child, index) => (
              <TreeNode
                key={`${child.name}-${index}`}
                node={child}
                depth={depth + 1}
                onFileClick={onFileClick}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FileTree({
  root,
  title = "File System",
  onFileClick,
}: FileTreeProps) {
  return (
    <div className="bg-[var(--color-bg-secondary)] rounded-lg border border-[var(--color-border)] overflow-hidden">
      <div className="px-4 py-2 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">
          {title}
        </span>
      </div>
      <div className="p-2 max-h-[400px] overflow-y-auto">
        <TreeNode node={root} onFileClick={onFileClick} />
      </div>
    </div>
  );
}

// Helper to create a .git directory structure
export function createGitDirectoryStructure(options: {
  hasObjects?: boolean;
  hasRefs?: boolean;
  hasHead?: boolean;
  objectFiles?: string[];
  branches?: string[];
}): FileNode {
  const {
    hasObjects = true,
    hasRefs = true,
    hasHead = true,
    objectFiles = [],
    branches = ["main"],
  } = options;

  const gitChildren: FileNode[] = [];

  if (hasHead) {
    gitChildren.push({
      name: "HEAD",
      type: "file",
      content: "ref: refs/heads/main",
      highlight: true,
    });
  }

  if (hasObjects) {
    const objectsChildren: FileNode[] = [];

    // Group objects by first 2 chars of hash
    const grouped: Record<string, string[]> = {};
    objectFiles.forEach((hash) => {
      const prefix = hash.substring(0, 2);
      if (!grouped[prefix]) grouped[prefix] = [];
      grouped[prefix].push(hash.substring(2));
    });

    Object.entries(grouped).forEach(([prefix, files]) => {
      objectsChildren.push({
        name: prefix,
        type: "directory",
        children: files.map((f) => ({ name: f, type: "file" as const })),
      });
    });

    gitChildren.push({
      name: "objects",
      type: "directory",
      children:
        objectsChildren.length > 0
          ? objectsChildren
          : [
              { name: "info", type: "directory", children: [] },
              { name: "pack", type: "directory", children: [] },
            ],
    });
  }

  if (hasRefs) {
    gitChildren.push({
      name: "refs",
      type: "directory",
      children: [
        {
          name: "heads",
          type: "directory",
          children: branches.map((b) => ({ name: b, type: "file" as const })),
        },
        { name: "tags", type: "directory", children: [] },
      ],
    });
  }

  return {
    name: ".git",
    type: "directory",
    children: gitChildren,
  };
}
