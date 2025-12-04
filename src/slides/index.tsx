import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Terminal } from "../components/Terminal";
import { GitObjectVisualizer } from "../components/GitObjectVisualizer";
import { FileTree, createGitDirectoryStructure } from "../components/FileTree";
import {
  GitBranch,
  Layers,
  Database,
  FileText,
  FolderTree,
  GitCommit,
  Zap,
  BookOpen,
  Terminal as TerminalIcon,
  Eye,
  Wrench,
  Rocket,
} from "lucide-react";

export interface Slide {
  title: string;
  section?: string;
  content: ReactNode;
}

// Reusable slide wrapper component
function SlideWrapper({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className={`min-h-screen pb-24 pt-8 px-6 ${className}`}
    >
      <div className="max-w-5xl mx-auto">{children}</div>
    </motion.div>
  );
}

function SectionTitle({
  children,
  icon: Icon,
}: {
  children: ReactNode;
  icon?: typeof GitBranch;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {Icon && <Icon size={32} className="text-[var(--color-accent-orange)]" />}
      <h1 className="text-4xl font-bold bg-gradient-to-r from-[var(--color-accent-orange)] to-[var(--color-accent-purple)] bg-clip-text text-transparent">
        {children}
      </h1>
    </div>
  );
}

function Paragraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
      {children}
    </p>
  );
}

function Highlight({
  children,
  color = "orange",
}: {
  children: ReactNode;
  color?: "orange" | "green" | "blue" | "purple" | "yellow";
}) {
  const colors = {
    orange: "var(--color-accent-orange)",
    green: "var(--color-accent-green)",
    blue: "var(--color-accent-blue)",
    purple: "var(--color-accent-purple)",
    yellow: "var(--color-accent-yellow)",
  };
  return (
    <span style={{ color: colors[color] }} className="font-semibold">
      {children}
    </span>
  );
}

function CodeInline({ children }: { children: ReactNode }) {
  return (
    <code className="px-2 py-1 bg-[var(--color-bg-tertiary)] rounded text-[var(--color-accent-green)] text-sm">
      {children}
    </code>
  );
}

function Card({
  children,
  title,
  icon: Icon,
}: {
  children: ReactNode;
  title?: string;
  icon?: typeof GitBranch;
}) {
  return (
    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-6 mb-4">
      {title && (
        <div className="flex items-center gap-2 mb-3">
          {Icon && (
            <Icon size={20} className="text-[var(--color-accent-orange)]" />
          )}
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
            {title}
          </h3>
        </div>
      )}
      {children}
    </div>
  );
}

function BulletList({ items }: { items: (string | ReactNode)[] }) {
  return (
    <ul className="space-y-2 mb-4">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-[var(--color-text-secondary)]"
        >
          <span className="text-[var(--color-accent-orange)] mt-1">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TwoColumn({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

// ============================================
// SLIDES DEFINITION
// ============================================

export const slides: Slide[] = [
  // SLIDE 0: Welcome
  {
    title: "Welcome",
    section: "Introduction",
    content: (
      <SlideWrapper className="flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mb-8"
          >
            <GitBranch
              size={80}
              className="mx-auto text-[var(--color-accent-orange)]"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-[var(--color-accent-orange)] via-[var(--color-accent-purple)] to-[var(--color-accent-blue)] bg-clip-text text-transparent"
          >
            Git Internals
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-[var(--color-text-secondary)] mb-8"
          >
            Welcome ninjas! 🥷
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto"
          >
            We are going to walk through the process of creating a git
            repository
            <Highlight> totally by hand / from scratch</Highlight> and learn how
            it works and operates under the hood.
          </motion.p>
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 1: Overview
  {
    title: "What We Will Cover",
    section: "Introduction",
    content: (
      <SlideWrapper>
        <SectionTitle icon={BookOpen}>What We Will Cover</SectionTitle>
        <Paragraph>
          This presentation is divided into two main parts, taking you from
          everyday Git usage to understanding its deepest internals.
        </Paragraph>

        <TwoColumn
          left={
            <Card title="Part 1: Foundation" icon={Eye}>
              <BulletList
                items={[
                  <>
                    <Highlight color="blue">Plumbing vs Porcelain</Highlight>{" "}
                    commands
                  </>,
                  "The Git data model at a decent depth",
                  "Understanding what happens when you run common commands",
                  "Exploring the .git directory",
                ]}
              />
            </Card>
          }
          right={
            <Card title="Part 2: God Mode" icon={Zap}>
              <BulletList
                items={[
                  <>
                    <Highlight color="purple">
                      Creating a git repo from scratch
                    </Highlight>
                  </>,
                  "Building files, trees, commits by hand",
                  "Understanding SHA-1 hashing",
                  "Learning all plumbing commands",
                ]}
              />
            </Card>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 2: Porcelain vs Plumbing
  {
    title: "Porcelain vs Plumbing",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Layers}>
          Porcelain vs Plumbing Commands
        </SectionTitle>
        <Paragraph>
          The Git API has two types of commands. Understanding this distinction
          is key to understanding Git's architecture.
        </Paragraph>

        <TwoColumn
          left={
            <Card title="Porcelain Commands" icon={Wrench}>
              <Paragraph>
                High-level commands that we interact with regularly. These are
                the
                <Highlight color="green"> user-friendly</Highlight> interface to
                Git.
              </Paragraph>
              <div className="bg-[var(--color-bg-primary)] p-4 rounded-lg font-mono text-sm">
                <div className="text-[var(--color-accent-green)]">git init</div>
                <div className="text-[var(--color-accent-green)]">git add</div>
                <div className="text-[var(--color-accent-green)]">
                  git commit
                </div>
                <div className="text-[var(--color-accent-green)]">
                  git checkout
                </div>
                <div className="text-[var(--color-accent-green)]">
                  git branch
                </div>
                <div className="text-[var(--color-accent-green)]">
                  git merge
                </div>
                <div className="text-[var(--color-accent-green)]">
                  git push / pull
                </div>
              </div>
            </Card>
          }
          right={
            <Card title="Plumbing Commands" icon={TerminalIcon}>
              <Paragraph>
                Low-level commands used to build Porcelain commands. They give
                you
                <Highlight color="purple"> direct access</Highlight> to Git's
                internals.
              </Paragraph>
              <div className="bg-[var(--color-bg-primary)] p-4 rounded-lg font-mono text-sm">
                <div className="text-[var(--color-accent-purple)]">
                  git cat-file
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git hash-object
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git write-tree
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git commit-tree
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git update-index
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git update-ref
                </div>
                <div className="text-[var(--color-accent-purple)]">
                  git rev-parse
                </div>
              </div>
            </Card>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 3: Git Init Demo
  {
    title: "What Happens with git init?",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Rocket}>What Happens with git init?</SectionTitle>
        <Paragraph>
          Let's see what happens when we create a git repository and spy on the
          <CodeInline>.git</CodeInline> directory.
        </Paragraph>

        <TwoColumn
          left={
            <Terminal
              title="Terminal"
              lines={[
                {
                  type: "comment",
                  content: "# Create a new directory and initialize git",
                },
                {
                  type: "command",
                  content: "mkdir my-project && cd my-project",
                },
                { type: "command", content: "git init" },
                {
                  type: "output",
                  content:
                    "Initialized empty Git repository in /my-project/.git/",
                },
                { type: "comment", content: "# Let's see what was created" },
                { type: "command", content: "tree .git" },
                {
                  type: "output",
                  content:
                    ".git\n├── HEAD\n├── config\n├── objects/\n│   ├── info/\n│   └── pack/\n└── refs/\n    ├── heads/\n    └── tags/",
                },
              ]}
            />
          }
          right={
            <div>
              <FileTree
                title=".git directory"
                root={createGitDirectoryStructure({
                  hasObjects: true,
                  hasRefs: true,
                  hasHead: true,
                })}
              />
              <Card title="Key Takeaway">
                <Paragraph>
                  Git created a <CodeInline>.git</CodeInline> directory with the
                  minimum structure for a working repository!
                </Paragraph>
              </Card>
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 4: Add and Commit
  {
    title: "Add and Commit Flow",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Database}>Add and Commit Flow</SectionTitle>
        <Paragraph>
          Let's create a file, add it, and commit it while watching what happens
          in the
          <CodeInline>.git</CodeInline> directory.
        </Paragraph>

        <Terminal
          title="Terminal"
          lines={[
            { type: "comment", content: "# Create a file with some content" },
            { type: "command", content: 'echo "hello ninjas" > ninjas.txt' },
            { type: "comment", content: "# Add the file to staging area" },
            { type: "command", content: "git add ninjas.txt" },
            {
              type: "comment",
              content: "# Check what's in the staging area (index)",
            },
            { type: "command", content: "git ls-files --stage" },
            {
              type: "output",
              content:
                "100644 e3eb23cf0c6972a03020f1083d3ef5c921e76e84 0\tninjas.txt",
            },
            { type: "comment", content: "# Commit the file" },
            {
              type: "command",
              content: 'git commit -m "initial commit of ninjas.txt"',
            },
            {
              type: "output",
              content:
                "[main (root-commit) 18b0683] initial commit of ninjas.txt\n 1 file changed, 1 insertion(+)",
            },
          ]}
        />

        <div className="mt-6">
          <Card title="Questions That Arise">
            <BulletList
              items={[
                <>
                  Where did the file go? → The{" "}
                  <Highlight color="green">objects folder</Highlight>
                </>,
                <>
                  What is the long hash? → A{" "}
                  <Highlight color="yellow">SHA-1 hash</Highlight> of the
                  content
                </>,
                <>
                  Where is the filename? → In the{" "}
                  <Highlight color="blue">index</Highlight> and{" "}
                  <Highlight color="blue">tree</Highlight> objects
                </>,
              ]}
            />
          </Card>
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 5: Git Objects Introduction
  {
    title: "Git Objects",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Database}>
          The Three Fundamental Git Objects
        </SectionTitle>
        <Paragraph>
          Git has three main fundamental types of objects. Everything else is
          built on top of these.
        </Paragraph>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[var(--color-accent-green)]/10 border-2 border-[var(--color-accent-green)] rounded-xl p-6"
          >
            <FileText
              size={40}
              className="text-[var(--color-accent-green)] mb-4"
            />
            <h3 className="text-xl font-bold text-[var(--color-accent-green)] mb-2">
              Blob
            </h3>
            <p className="text-[var(--color-text-secondary)] text-sm">
              A blob is a <strong>file</strong> in Git. It contains the
              data/contents of a file, but knows <em>nothing</em> about the
              file's name.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[var(--color-accent-blue)]/10 border-2 border-[var(--color-accent-blue)] rounded-xl p-6"
          >
            <FolderTree
              size={40}
              className="text-[var(--color-accent-blue)] mb-4"
            />
            <h3 className="text-xl font-bold text-[var(--color-accent-blue)] mb-2">
              Tree
            </h3>
            <p className="text-[var(--color-text-secondary)] text-sm">
              A tree is a <strong>directory</strong> in Git. It contains
              references to blobs and other trees (subdirectories), along with
              their names.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[var(--color-accent-purple)]/10 border-2 border-[var(--color-accent-purple)] rounded-xl p-6"
          >
            <GitCommit
              size={40}
              className="text-[var(--color-accent-purple)] mb-4"
            />
            <h3 className="text-xl font-bold text-[var(--color-accent-purple)] mb-2">
              Commit
            </h3>
            <p className="text-[var(--color-text-secondary)] text-sm">
              A commit is a <strong>snapshot</strong> of the repository at a
              specific point in time. It points to a tree and includes metadata
              (author, message, parent).
            </p>
          </motion.div>
        </div>

        <Card title="Key Insight">
          <Paragraph>
            All objects are stored in <CodeInline>.git/objects</CodeInline> and
            identified by a<Highlight color="yellow"> SHA-1 hash</Highlight>.
            This hash is computed from the object's content, making Git a{" "}
            <strong>content-addressable filesystem</strong>.
          </Paragraph>
        </Card>
      </SlideWrapper>
    ),
  },

  // SLIDE 6: Inspecting Objects with cat-file
  {
    title: "Inspecting Objects",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Eye}>
          Inspecting Objects with git cat-file
        </SectionTitle>
        <Paragraph>
          <CodeInline>git cat-file</CodeInline> is a plumbing command that lets
          us inspect the contents of any object in the object database.
        </Paragraph>

        <Terminal
          title="Inspecting Git Objects"
          lines={[
            { type: "comment", content: "# Check the type of an object" },
            { type: "command", content: "git cat-file -t e3eb23c" },
            { type: "output", content: "blob" },
            { type: "comment", content: "# View the content of the blob" },
            { type: "command", content: "git cat-file -p e3eb23c" },
            { type: "output", content: "hello ninjas" },
            { type: "comment", content: "# List all objects with their types" },
            {
              type: "command",
              content:
                "git cat-file --batch-all-objects --batch-check='%(objectname) --> %(objecttype)'",
            },
            {
              type: "output",
              content:
                "18b0683... --> commit\n9a8b7c6... --> tree\ne3eb23c... --> blob",
            },
          ]}
        />

        <div className="mt-6">
          <GitObjectVisualizer
            objects={[
              {
                type: "commit",
                hash: "18b0683...",
                message: "initial commit of ninjas.txt",
              },
              { type: "tree", hash: "9a8b7c6...", name: "/" },
              {
                type: "blob",
                hash: "e3eb23c...",
                content: "hello ninjas",
                name: "ninjas.txt",
              },
            ]}
          />
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 7: HEAD and Refs
  {
    title: "HEAD and References",
    section: "Part 1: Foundation",
    content: (
      <SlideWrapper>
        <SectionTitle icon={GitBranch}>HEAD and References</SectionTitle>
        <Paragraph>
          Let's understand what HEAD is and how Git tracks branches.
        </Paragraph>

        <TwoColumn
          left={
            <Terminal
              title="Exploring HEAD"
              lines={[
                { type: "comment", content: "# What is HEAD?" },
                { type: "command", content: "cat .git/HEAD" },
                { type: "output", content: "ref: refs/heads/main" },
                { type: "comment", content: "# What does main point to?" },
                { type: "command", content: "cat .git/refs/heads/main" },
                { type: "output", content: "18b0683..." },
                {
                  type: "comment",
                  content: "# Using rev-parse to resolve references",
                },
                { type: "command", content: "git rev-parse HEAD" },
                { type: "output", content: "18b0683..." },
                { type: "command", content: "git rev-parse main" },
                { type: "output", content: "18b0683..." },
              ]}
            />
          }
          right={
            <div>
              <Card title="Understanding the Chain">
                <div className="flex flex-col items-center gap-4 py-4">
                  <div className="px-4 py-2 bg-[var(--color-accent-orange)]/20 border-2 border-[var(--color-accent-orange)] rounded-lg">
                    <span className="font-bold text-[var(--color-accent-orange)]">
                      HEAD
                    </span>
                  </div>
                  <div className="text-2xl text-[var(--color-text-secondary)]">
                    ↓
                  </div>
                  <div className="px-4 py-2 bg-[var(--color-accent-blue)]/20 border-2 border-[var(--color-accent-blue)] rounded-lg">
                    <span className="font-bold text-[var(--color-accent-blue)]">
                      refs/heads/main
                    </span>
                  </div>
                  <div className="text-2xl text-[var(--color-text-secondary)]">
                    ↓
                  </div>
                  <div className="px-4 py-2 bg-[var(--color-accent-purple)]/20 border-2 border-[var(--color-accent-purple)] rounded-lg">
                    <span className="font-bold text-[var(--color-accent-purple)]">
                      commit 18b0683...
                    </span>
                  </div>
                </div>
              </Card>
              <Card title="Key Insight">
                <Paragraph>
                  HEAD is a pointer to the current branch, and the branch is a
                  pointer to a commit. At the end of the day,{" "}
                  <Highlight color="yellow">the hash is fundamental</Highlight>{" "}
                  - everything else is built on top of it!
                </Paragraph>
              </Card>
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 8: Part 2 Intro
  {
    title: "Part 2: God Mode",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper className="flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 1 }}
            className="mb-8"
          >
            <Zap
              size={80}
              className="mx-auto text-[var(--color-accent-purple)]"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[var(--color-accent-purple)] to-[var(--color-accent-blue)] bg-clip-text text-transparent"
          >
            Part 2: God Mode
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto"
          >
            Creating a git repository from scratch using only plumbing commands.
            No <CodeInline>git init</CodeInline>. No{" "}
            <CodeInline>git add</CodeInline>. No{" "}
            <CodeInline>git commit</CodeInline>.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[var(--color-accent-yellow)]"
          >
            Let's demystify the black magic of Git! ✨
          </motion.div>
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 9: Creating .git manually
  {
    title: "Creating .git Manually",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Wrench}>Creating .git Manually</SectionTitle>
        <Paragraph>
          The minimum structure for a working Git repository requires just three
          things:
        </Paragraph>

        <TwoColumn
          left={
            <div>
              <Terminal
                title="Building .git from scratch"
                lines={[
                  { type: "command", content: "mkdir my-repo && cd my-repo" },
                  {
                    type: "comment",
                    content: "# Check git status - should fail",
                  },
                  { type: "command", content: "git status" },
                  { type: "output", content: "fatal: not a git repository" },
                  {
                    type: "comment",
                    content: "# Create the minimum structure",
                  },
                  { type: "command", content: "mkdir .git" },
                  { type: "command", content: "mkdir .git/objects" },
                  { type: "command", content: "mkdir -p .git/refs/heads" },
                  {
                    type: "command",
                    content: 'printf "ref: refs/heads/main\\n" > .git/HEAD',
                  },
                  { type: "comment", content: "# Now check git status again" },
                  { type: "command", content: "git status" },
                  {
                    type: "output",
                    content: "On branch main\n\nNo commits yet",
                  },
                ]}
              />
            </div>
          }
          right={
            <div>
              <Card title="The Three Requirements">
                <BulletList
                  items={[
                    <>
                      <CodeInline>objects/</CodeInline> - Where all repository
                      data is stored
                    </>,
                    <>
                      <CodeInline>refs/</CodeInline> - Pointers to commits
                      (branches, tags)
                    </>,
                    <>
                      <CodeInline>HEAD</CodeInline> - Pointer to the current
                      branch/commit
                    </>,
                  ]}
                />
              </Card>
              <FileTree
                title="Minimum .git structure"
                root={createGitDirectoryStructure({
                  hasObjects: true,
                  hasRefs: true,
                  hasHead: true,
                  branches: [],
                })}
              />
              <div className="mt-4 p-4 bg-[var(--color-accent-green)]/10 border border-[var(--color-accent-green)] rounded-lg">
                <p className="text-[var(--color-accent-green)] font-semibold">
                  🎉 Who needs git init? We just created a working repo
                  manually!
                </p>
              </div>
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 10: Creating a Blob
  {
    title: "Creating a Blob",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={FileText}>Creating a Blob</SectionTitle>
        <Paragraph>
          A blob stores file content. Let's create one using{" "}
          <CodeInline>git hash-object</CodeInline>.
        </Paragraph>

        <TwoColumn
          left={
            <Terminal
              title="Creating a blob"
              lines={[
                { type: "comment", content: "# Create a blob from stdin" },
                {
                  type: "command",
                  content: 'echo "hello ninjas" | git hash-object -w --stdin',
                },
                {
                  type: "output",
                  content: "e3eb23cf0c6972a03020f1083d3ef5c921e76e84",
                },
                { type: "comment", content: "# Verify the object was created" },
                { type: "command", content: "ls .git/objects/e3/" },
                {
                  type: "output",
                  content: "eb23cf0c6972a03020f1083d3ef5c921e76e84",
                },
                { type: "comment", content: "# Check the type" },
                { type: "command", content: "git cat-file -t e3eb23c" },
                { type: "output", content: "blob" },
                { type: "comment", content: "# View the content" },
                { type: "command", content: "git cat-file -p e3eb23c" },
                { type: "output", content: "hello ninjas" },
              ]}
            />
          }
          right={
            <div>
              <Card title="How hash-object works">
                <Paragraph>
                  The <CodeInline>-w</CodeInline> flag tells Git to actually
                  write the object to the database. Without it, Git would just
                  compute and print the hash.
                </Paragraph>
                <Paragraph>
                  The hash <CodeInline>e3eb23c...</CodeInline> is stored as:
                </Paragraph>
                <div className="bg-[var(--color-bg-primary)] p-3 rounded font-mono text-sm">
                  <span className="text-[var(--color-accent-yellow)]">
                    .git/objects/
                  </span>
                  <span className="text-[var(--color-accent-orange)]">e3</span>/
                  <span className="text-[var(--color-accent-green)]">
                    eb23cf0c6972...
                  </span>
                </div>
              </Card>
              <Card title="What's in a Blob?">
                <Paragraph>
                  A blob contains <strong>only the content</strong> - no
                  filename, no permissions, no metadata. Just raw data.
                </Paragraph>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  Format:{" "}
                  <CodeInline>
                    blob {"{size}"}\0{"{content}"}
                  </CodeInline>
                </div>
              </Card>
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 11: Adding to Index
  {
    title: "Adding to the Index",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={Database}>
          Adding to the Index (Staging Area)
        </SectionTitle>
        <Paragraph>
          The index is Git's staging area. We use{" "}
          <CodeInline>git update-index</CodeInline> to add our blob with a
          filename.
        </Paragraph>

        <Terminal
          title="Updating the index"
          lines={[
            {
              type: "comment",
              content: "# Add the blob to the index with a filename",
            },
            {
              type: "command",
              content:
                "git update-index --add --cacheinfo 100644 e3eb23cf0c6972a03020f1083d3ef5c921e76e84 ninjas.txt",
            },
            { type: "comment", content: "# Check what's in the index" },
            { type: "command", content: "git ls-files --stage" },
            {
              type: "output",
              content:
                "100644 e3eb23cf0c6972a03020f1083d3ef5c921e76e84 0\tninjas.txt",
            },
          ]}
        />

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Card title="Understanding the Parameters">
            <BulletList
              items={[
                <>
                  <CodeInline>--add</CodeInline> - Add a new entry to the index
                </>,
                <>
                  <CodeInline>--cacheinfo</CodeInline> - Register file info
                  directly
                </>,
                <>
                  <CodeInline>100644</CodeInline> - File mode (regular file)
                </>,
                <>
                  <CodeInline>e3eb23c...</CodeInline> - The blob's SHA-1 hash
                </>,
                <>
                  <CodeInline>ninjas.txt</CodeInline> - The filename to
                  associate
                </>,
              ]}
            />
          </Card>
          <Card title="File Modes">
            <div className="font-mono text-sm space-y-1">
              <div>
                <span className="text-[var(--color-accent-green)]">100644</span>{" "}
                - Regular file
              </div>
              <div>
                <span className="text-[var(--color-accent-blue)]">100755</span>{" "}
                - Executable file
              </div>
              <div>
                <span className="text-[var(--color-accent-purple)]">
                  120000
                </span>{" "}
                - Symbolic link
              </div>
              <div>
                <span className="text-[var(--color-accent-orange)]">
                  040000
                </span>{" "}
                - Directory (tree)
              </div>
            </div>
          </Card>
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 12: Creating a Tree
  {
    title: "Creating a Tree",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={FolderTree}>Creating a Tree</SectionTitle>
        <Paragraph>
          A tree represents a directory. We use{" "}
          <CodeInline>git write-tree</CodeInline> to create a tree from the
          current index.
        </Paragraph>

        <TwoColumn
          left={
            <Terminal
              title="Creating a tree"
              lines={[
                { type: "comment", content: "# Create a tree from the index" },
                { type: "command", content: "git write-tree" },
                {
                  type: "output",
                  content: "9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b",
                },
                { type: "comment", content: "# Check the type" },
                { type: "command", content: "git cat-file -t 9a8b7c6" },
                { type: "output", content: "tree" },
                { type: "comment", content: "# View the tree content" },
                { type: "command", content: "git cat-file -p 9a8b7c6" },
                {
                  type: "output",
                  content: "100644 blob e3eb23c...    ninjas.txt",
                },
              ]}
            />
          }
          right={
            <div>
              <Card title="What's in a Tree?">
                <Paragraph>A tree contains entries, each with:</Paragraph>
                <BulletList
                  items={[
                    "File mode (permissions)",
                    "Object type (blob or tree)",
                    "SHA-1 hash of the object",
                    "Filename",
                  ]}
                />
              </Card>
              <GitObjectVisualizer
                objects={[
                  { type: "tree", hash: "9a8b7c6...", name: "root" },
                  {
                    type: "blob",
                    hash: "e3eb23c...",
                    content: "hello ninjas",
                    name: "ninjas.txt",
                  },
                ]}
              />
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 13: Creating a Commit
  {
    title: "Creating a Commit",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={GitCommit}>Creating a Commit</SectionTitle>
        <Paragraph>
          A commit ties everything together. We use{" "}
          <CodeInline>git commit-tree</CodeInline> to create a commit pointing
          to our tree.
        </Paragraph>

        <Terminal
          title="Creating a commit"
          lines={[
            { type: "comment", content: "# Create a commit from the tree" },
            {
              type: "command",
              content:
                'git commit-tree 9a8b7c6 -m "Genesis commit - it all starts here"',
            },
            {
              type: "output",
              content: "18b0683d03e66fd0a13be9a915f923be6ba3b35",
            },
            { type: "comment", content: "# Check the type" },
            { type: "command", content: "git cat-file -t 18b0683" },
            { type: "output", content: "commit" },
            { type: "comment", content: "# View the commit content" },
            { type: "command", content: "git cat-file -p 18b0683" },
            {
              type: "output",
              content:
                "tree 9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b\nauthor Ninja <ninja@example.com> 1234567890 +0000\ncommitter Ninja <ninja@example.com> 1234567890 +0000\n\nGenesis commit - it all starts here",
            },
          ]}
        />

        <div className="mt-6">
          <GitObjectVisualizer
            objects={[
              {
                type: "commit",
                hash: "18b0683...",
                message: "Genesis commit - it all starts here",
              },
              { type: "tree", hash: "9a8b7c6...", name: "root" },
              {
                type: "blob",
                hash: "e3eb23c...",
                content: "hello ninjas",
                name: "ninjas.txt",
              },
            ]}
          />
        </div>
      </SlideWrapper>
    ),
  },

  // SLIDE 14: Updating References
  {
    title: "Updating References",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={GitBranch}>Updating References</SectionTitle>
        <Paragraph>
          We have a commit, but Git doesn't know about it yet! We need to update
          the branch reference to point to our commit.
        </Paragraph>

        <TwoColumn
          left={
            <Terminal
              title="Updating refs"
              lines={[
                { type: "comment", content: "# Check current state" },
                { type: "command", content: "git rev-parse HEAD" },
                { type: "output", content: "fatal: ambiguous argument 'HEAD'" },
                {
                  type: "comment",
                  content: "# Update the main branch to point to our commit",
                },
                {
                  type: "command",
                  content: "git update-ref refs/heads/main 18b0683",
                },
                {
                  type: "comment",
                  content: "# Or simply write the hash to the file",
                },
                {
                  type: "command",
                  content: 'printf "18b0683...\\n" > .git/refs/heads/main',
                },
                { type: "comment", content: "# Now check again" },
                { type: "command", content: "git rev-parse HEAD" },
                {
                  type: "output",
                  content: "18b0683d03e66fd0a13be9a915f923be6ba3b35",
                },
                { type: "command", content: "git log --oneline" },
                {
                  type: "output",
                  content: "18b0683 Genesis commit - it all starts here",
                },
              ]}
            />
          }
          right={
            <div>
              <Card title="The Reference Chain">
                <div className="flex flex-col items-center gap-2 py-4 text-sm">
                  <div className="px-3 py-1 bg-[var(--color-accent-orange)]/20 border border-[var(--color-accent-orange)] rounded">
                    HEAD → refs/heads/main
                  </div>
                  <div className="text-[var(--color-text-secondary)]">↓</div>
                  <div className="px-3 py-1 bg-[var(--color-accent-blue)]/20 border border-[var(--color-accent-blue)] rounded">
                    refs/heads/main → 18b0683
                  </div>
                  <div className="text-[var(--color-text-secondary)]">↓</div>
                  <div className="px-3 py-1 bg-[var(--color-accent-purple)]/20 border border-[var(--color-accent-purple)] rounded">
                    commit → tree → blob
                  </div>
                </div>
              </Card>
              <Card title="Success!">
                <Paragraph>
                  We now have a complete Git repository with a commit, all
                  created
                  <Highlight color="green">
                    {" "}
                    without using git init, git add, or git commit
                  </Highlight>
                  !
                </Paragraph>
              </Card>
            </div>
          }
        />
      </SlideWrapper>
    ),
  },

  // SLIDE 15: Checking Out Files
  {
    title: "Checking Out Files",
    section: "Part 2: God Mode",
    content: (
      <SlideWrapper>
        <SectionTitle icon={FileText}>Checking Out Files</SectionTitle>
        <Paragraph>
          Wait - where's our actual file? The commit exists, but the working
          directory is empty!
        </Paragraph>

        <Terminal
          title="Restoring files from Git"
          lines={[
            { type: "command", content: "ls" },
            { type: "output", content: "(empty)" },
            {
              type: "comment",
              content:
                "# The file is in Git, but not in our working directory!",
            },
            { type: "command", content: "git show HEAD:ninjas.txt" },
            { type: "output", content: "hello ninjas" },
            { type: "comment", content: "# Checkout the file from HEAD" },
            { type: "command", content: "git checkout HEAD -- ninjas.txt" },
            { type: "command", content: "ls" },
            { type: "output", content: "ninjas.txt" },
            { type: "command", content: "cat ninjas.txt" },
            { type: "output", content: "hello ninjas" },
          ]}
        />

        <Card title="Understanding the Separation">
          <Paragraph>Git maintains three distinct areas:</Paragraph>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="text-center p-4 bg-[var(--color-bg-primary)] rounded-lg">
              <div className="text-[var(--color-accent-green)] font-bold mb-2">
                Working Directory
              </div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                Your actual files on disk
              </div>
            </div>
            <div className="text-center p-4 bg-[var(--color-bg-primary)] rounded-lg">
              <div className="text-[var(--color-accent-blue)] font-bold mb-2">
                Index (Staging)
              </div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                What will go into the next commit
              </div>
            </div>
            <div className="text-center p-4 bg-[var(--color-bg-primary)] rounded-lg">
              <div className="text-[var(--color-accent-purple)] font-bold mb-2">
                Repository
              </div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                The .git/objects database
              </div>
            </div>
          </div>
        </Card>
      </SlideWrapper>
    ),
  },

  // SLIDE 16: Summary
  {
    title: "Summary",
    section: "Conclusion",
    content: (
      <SlideWrapper>
        <SectionTitle icon={BookOpen}>What We Learned</SectionTitle>

        <div className="grid md:grid-cols-2 gap-6">
          <Card title="Git's Data Model">
            <BulletList
              items={[
                <>
                  <Highlight color="green">Blob</Highlight> - File content (no
                  name)
                </>,
                <>
                  <Highlight color="blue">Tree</Highlight> - Directory (names +
                  references)
                </>,
                <>
                  <Highlight color="purple">Commit</Highlight> - Snapshot (tree
                  + metadata)
                </>,
                <>
                  <Highlight color="orange">Reference</Highlight> - Pointer to a
                  commit
                </>,
              ]}
            />
          </Card>

          <Card title="Plumbing Commands">
            <BulletList
              items={[
                <>
                  <CodeInline>hash-object</CodeInline> - Create a blob
                </>,
                <>
                  <CodeInline>update-index</CodeInline> - Stage files
                </>,
                <>
                  <CodeInline>write-tree</CodeInline> - Create a tree
                </>,
                <>
                  <CodeInline>commit-tree</CodeInline> - Create a commit
                </>,
                <>
                  <CodeInline>update-ref</CodeInline> - Update references
                </>,
                <>
                  <CodeInline>cat-file</CodeInline> - Inspect objects
                </>,
              ]}
            />
          </Card>
        </div>

        <Card title="Key Takeaways">
          <BulletList
            items={[
              "Git is a content-addressable filesystem - everything is identified by SHA-1 hash",
              "The .git directory is just files - no magic, no black box",
              "Porcelain commands are built on top of plumbing commands",
              "Understanding the internals gives you complete control over Git",
            ]}
          />
        </Card>

        <div className="mt-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-[var(--color-accent-orange)]"
          >
            Git is just a machine - not a black box! 🎉
          </motion.p>
        </div>
      </SlideWrapper>
    ),
  },
];
