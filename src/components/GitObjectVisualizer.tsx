import { motion } from "framer-motion";
import { FileText, FolderTree, GitCommit, GitBranch } from "lucide-react";

export type GitObjectType = "blob" | "tree" | "commit" | "ref";

interface GitObject {
  type: GitObjectType;
  hash: string;
  content?: string;
  name?: string;
  children?: GitObject[];
  parent?: string;
  message?: string;
  author?: string;
  timestamp?: string;
}

interface GitObjectVisualizerProps {
  objects: GitObject[];
  highlightHash?: string;
  showConnections?: boolean;
}

const objectColors: Record<GitObjectType, string> = {
  blob: "var(--color-accent-green)",
  tree: "var(--color-accent-blue)",
  commit: "var(--color-accent-purple)",
  ref: "var(--color-accent-orange)",
};

const objectIcons: Record<GitObjectType, typeof FileText> = {
  blob: FileText,
  tree: FolderTree,
  commit: GitCommit,
  ref: GitBranch,
};

function GitObjectCard({
  object,
  isHighlighted,
}: {
  object: GitObject;
  isHighlighted: boolean;
}) {
  const Icon = objectIcons[object.type];
  const color = objectColors[object.type];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className={`
        relative p-4 rounded-lg border-2 transition-all
        ${isHighlighted ? "ring-2 ring-white/50" : ""}
      `}
      style={{
        borderColor: color,
        backgroundColor: `${color}15`,
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon size={18} style={{ color }} />
        <span className="font-bold uppercase text-sm" style={{ color }}>
          {object.type}
        </span>
        {object.name && (
          <span className="text-[var(--color-text-secondary)] text-sm">
            ({object.name})
          </span>
        )}
      </div>

      <div className="font-mono text-xs text-[var(--color-accent-yellow)] mb-2 break-all">
        {object.hash.substring(0, 7)}...
      </div>

      {object.content && (
        <div className="text-sm text-[var(--color-text-secondary)] bg-[var(--color-bg-primary)] p-2 rounded mt-2 font-mono">
          {object.content.length > 50
            ? object.content.substring(0, 50) + "..."
            : object.content}
        </div>
      )}

      {object.message && (
        <div className="text-sm text-[var(--color-text-primary)] mt-2 italic">
          "{object.message}"
        </div>
      )}

      {object.children && object.children.length > 0 && (
        <div className="mt-2 text-xs text-[var(--color-text-secondary)]">
          Contains: {object.children.length} item(s)
        </div>
      )}
    </motion.div>
  );
}

export function GitObjectVisualizer({
  objects,
  highlightHash,
}: GitObjectVisualizerProps) {
  // Group objects by type for layout
  const commits = objects.filter((o) => o.type === "commit");
  const trees = objects.filter((o) => o.type === "tree");
  const blobs = objects.filter((o) => o.type === "blob");
  const refs = objects.filter((o) => o.type === "ref");

  return (
    <div className="p-6 bg-[var(--color-bg-secondary)] rounded-lg border border-[var(--color-border)]">
      <h3 className="text-lg font-bold mb-4 text-[var(--color-text-primary)]">
        Git Object Database
      </h3>

      <div className="space-y-6">
        {/* Refs Row */}
        {refs.length > 0 && (
          <div>
            <div className="text-xs text-[var(--color-text-secondary)] mb-2 uppercase tracking-wide">
              References
            </div>
            <div className="flex flex-wrap gap-4">
              {refs.map((obj) => (
                <GitObjectCard
                  key={obj.hash}
                  object={obj}
                  isHighlighted={obj.hash === highlightHash}
                />
              ))}
            </div>
          </div>
        )}

        {/* Commits Row */}
        {commits.length > 0 && (
          <div>
            <div className="text-xs text-[var(--color-text-secondary)] mb-2 uppercase tracking-wide">
              Commits
            </div>
            <div className="flex flex-wrap gap-4">
              {commits.map((obj) => (
                <GitObjectCard
                  key={obj.hash}
                  object={obj}
                  isHighlighted={obj.hash === highlightHash}
                />
              ))}
            </div>
          </div>
        )}

        {/* Trees Row */}
        {trees.length > 0 && (
          <div>
            <div className="text-xs text-[var(--color-text-secondary)] mb-2 uppercase tracking-wide">
              Trees
            </div>
            <div className="flex flex-wrap gap-4">
              {trees.map((obj) => (
                <GitObjectCard
                  key={obj.hash}
                  object={obj}
                  isHighlighted={obj.hash === highlightHash}
                />
              ))}
            </div>
          </div>
        )}

        {/* Blobs Row */}
        {blobs.length > 0 && (
          <div>
            <div className="text-xs text-[var(--color-text-secondary)] mb-2 uppercase tracking-wide">
              Blobs
            </div>
            <div className="flex flex-wrap gap-4">
              {blobs.map((obj) => (
                <GitObjectCard
                  key={obj.hash}
                  object={obj}
                  isHighlighted={obj.hash === highlightHash}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: objectColors.blob }}
          ></div>
          <span>Blob (file content)</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: objectColors.tree }}
          ></div>
          <span>Tree (directory)</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: objectColors.commit }}
          ></div>
          <span>Commit (snapshot)</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded"
            style={{ backgroundColor: objectColors.ref }}
          ></div>
          <span>Reference (pointer)</span>
        </div>
      </div>
    </div>
  );
}
