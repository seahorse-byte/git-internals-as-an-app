Welcome ninjas!

We are going to walk through the process of creating a git repository totally by hand / from scratch and learn how it works and operates under the hood.

Before we move on though let's go over the plan for this learning session.
What are we covering:

### There are 2 main part of this presentation:

---

#### PART 1

- Plumbing commands vs Porcelain commands
- The Data model of git at a decent depth through regular/porcelain git commands

#### PART 2

- Going depth=100 or god mode
  - Creating a git repository from scratch
  - Creating files, trees, commits and history with our bare hands - or just plumbing commands
  - In the process of doing so we will learn how git works under the hood
    - learning the data model in depth
    - what is a blob, a tree, a commit?
    - how does git create a blob, a tree, a commit? the math, the logic the connection between them
    - what is the HEAD file?
    - we learn all the plumbing commands and how they work under the hood

---

# PART 1

```bash
# depth=1 / mere mortal mode
# STEP 1 of Part 1:
# The Git API has 2 types of commands: Porcelain and Plumbing.
```

    Porcelain commands are high level commands that we are used to interact with regularly:

```bash
git {init, add, commit, checkout, branch, merge, push, pull, stash, status, log, diff} # etc etc
```

    Plumbing commands are low level commands that are used to build Porcelain commands. They give you access to the inner workings of Git, and help demonstrate how and why Git does what it does. Many of these commands aren’t meant to be used manually on the command line, but rather to be used as building blocks for new tools and custom scripts. Some of the Plumbing commands that we are going to see in this presentation:

```bash
git cat-file
git ls-files --stage
git hash-object
git write-tree
git commit-tree
git update-index
git update-ref
git rev-parse
git rev-list
```

---

```bash
# depth=1 / mere mortal mode
# STEP 2 of Part 1:
# With that out of the way let's see what happens when we create a git repository with the git command and spy on the .git directory to see what's going on under the hood.
```

```bash
# open a new tmux session:
tmux new-session -n git-porcelain \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education/ && mkdir -p git-porcelain && cd git-porcelain && clear' C-m \; \
  split-window -h \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education/ && cd git-porcelain && clear' C-m \; \
  split-window -v \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education/ && cd git-porcelain && clear' C-m \; \
  select-pane -L


# on top right pane:
watch -n .5 tree .git

# on left top pane:
git init

# gonna turn off gpg signing for now
git config --local commit.gpgsign false
# git config --local user.signingkey 546A0F7DB5FDBB47

#
#
#
```

What just happened when we ran git init?
Git created a .git directory with the structure for a working repo. Let's keep an eye on it as we:

- create a file with some content in it
- git add it
- git commit with a message

```bash
# on top left pane:
echo "hello ninjas" > ninjas.txt

# let's keep an eye on the objects folder as we add the file
git add ninjas.txt

# let's see what is in the index (staging area)
git ls-files --stage

# let's keep an eye on the objects folder again as we commit the file
git commit -m "initial commit of ninjas.txt"
```

Ok, so what just happened? lots of questions come to mind.
Where did the file go? What is this objects folder? What is the long hash looking long number? where is the name of the file in here at all? Since we use git for all isnt it supposed to give us the name of the file somewhere? Let's answer all of these questions one by one.

1. Where did the file go?

- The "file" went to the objects folder

2. What is this objects folder?

- The objects folder is where git stores all the data

3. What is the long hash looking long number?

- The long hash looking long number is the sha1 hash of the file called blob in git calculated by git hash-object. oh jeez, yet another mysterious command. yet another strange name blob. Not to despair, we will learn about all of this soon.

4. Where is the name of the file in here at all?

- The name of the file is in the index (staging area). it is also engrained in the blob.

We used porcelain commands so far but only to see what's going on under the hood in a regular process as we do it every day.
Moving forward in the second part of the presentation, we are going to use plumbing commands mostly to see what's going on under the hood.

Let's start with the cat-file command:

    what is git cat-file?

    git cat-file is a plumbing command that is used to inspect the contents of an object in the object database.

let's see what it does:

```bash
# on left tmux pane:
git cat-file -t <hash>
# returns blob

# on left tmux pane:
git cat-file -p <hash>
# returns the content of the blob
```

    ?? a blob. what is a blob you would ask ??
    ------------------------------------------

    In Git, BLOB stands for Binary Large OBject.
    It is the simplest unit of storage in Git. You can think of a blob as pure file content.
    Here is the most important thing to understand about a blob: It contains the data of a file / the contents of it, but it knows nothing about the file's name. we will see later how git actually generates the blob and stores it in the objects folder.

alright let's move on. when we did the git add ninjas.txt we added the file to the index (staging area). we also saw that another object was created. let's inspect it with the cat-file command:

```bash
# on left tmux pane:

# show all objects with their hashes
# git rev-list --all --objects

git cat-file -t <hash>
# returns tree

git cat-file -p <hash>
# returns the content of the tree

# actually a nice command to show all objects with their hashes and types, git cat-file is quite powerful:
git cat-file --batch-all-objects --batch-check='%(objectname) -->  %(objecttype)'

git cat-file -t <hash_of_commit>
# returns commit

git cat-file -p <hash_of_commit>
# returns the content of the commit

```

Wait, what?
we know about the blob but what is a tree? What is a commit in this case? It is time to pause a bit and go over the data model of git at the level of a single commit.

Git has three main fundamental types of objects on which it stores data - blobs, trees and commits. that's it. Well, there are more like tags and refs but we will get to those later. The most important thing to understand about these objects is that they are all stored in the objects folder and they are all identified by a SHA-1 hash as we saw with the cat-file command.

- blob: a blob is a file in git
- tree: a tree is a directory in git that contains blobs and other directories or trees (subtrees)
- commit: a commit is a snapshot of the repository at a specific point in time which includes the tree and the parent commit + commit message and author and timestamp etc (metadata like gpg signature)

So, to recap before we start implementing git from scratch:

- git uses a SHA-1 hash to identify objects
- git uses a blob to represent a file
- git uses a tree to represent a directory which contains blobs and other dirs (subtrees)
- git uses a commit to represent a snapshot of the file system/repo at a specific point in time. in other words a commit is a representaion of the entire repo at a specific point in time.
- git uses a .git/objects directory to store the objects
- blob does not know anything about the file name
- tree does not know anything about the directory name

### LAST 2 CHECKS BEFORE WE START:

```bash
# let's check what this HEAD file is:
cat .git/HEAD
# returns: ref: refs/heads/main


# hmm -> what does this mean. It looks familiar right? when we do git log we see smth here that might suggest the exact same thing.

git log -1
# returns: <commit_hash> but also (HEAD -> main) == HEAD is "POINTING" to main
```

```bash
# let's inspect what this refs/heads/main file is:
cat .git/refs/heads/main
# returns: <commit_hash>
```

```bash
# let's inspect what this commit_hash is by using yet another plumbing command called rev-parse

# rev-parse -- short for revision parse. Its job is to take something "vague" (like a branch name, a tag, or a relative path) and turn it into something "explicit" (like a 40-character Hash ID or an absolute file path).
git rev-parse main
# returns: <commit_hash>
```

```bash
# let's inspect what this commit_hash is:
git rev-parse HEAD
# returns: <commit_hash>
```

oook. HEAD -> main -> and both of them get us 18b06838d03e66fd0a13be9a915f923be6ba3b35. That means that HEAD is nothing but a pointer to the current branch and the branch is nothing but a pointer to the current commit.
At the end of the day this hash is the fundamental aspect of git - everything else is built on top of it. keep that in mind. we are slowly digging deep right away, and our main goal is to take away the mystery from the inner workings of git - unravel the black magic of git.

#### **_Alright we are done with PART 1 and we are ready to implement git from scratch, and dive even deeper into what we just went through. I know at this point we have more questions than answers and understanding, but this was just the tip of the iceberg and a way to get your attention. This all will become clear as we go through the presentation. We will be able to talk more about the data model of git at the level of a single commit, and how it works under the hood. understand sha-1 and how it works is key to understanding git. understand the data model of git is key to understanding git. understand the plumbing commands is key to understanding git._**

---

# PART 2

```bash
#   Going depth=10 or god mode

#   Creating a git repository from scratch
#   Creating files, commits and history with our bare hands - plumbing commands
#   In the process of doing so we will learn how git works under the hood
#   learning the data model in depth
#   what is a blob, a tree, a commit in more detail
#   how does git create a blob, a tree, a commit? the math, the logic
#   and other things like what is the HEAD file, index, refs, etc

### let's go over each of these points in detail below
```

```bash
# OK. LET'S GO
```

---

---

---

---

---

---

---

```bash
tmux new-window -n git-god-mode \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education && mkdir -p git-god-mode && cd git-god-mode && clear' C-m \; \
  split-window -h \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education/ && cd git-god-mode && clear' C-m \; \
  split-window -v \; \
  send-keys 'cd ~/Documents/OLSI/DEV/Education/ && cd git-god-mode && clear' C-m \; \
  select-pane -L
```

```bash
# What do we do if we want to check thew status of our git repo?
git status

# this will show: fatal: not a git repository (or any of the parent directories): .git
# of course, since we haven't initialized it the git repo yet.
```

```bash
# we will actually just watch -n .5 tree .git and git status so that we dont have to do it manually all the time
watch -n .5 tree .git
watch -n .5 git status
```

```bash
# our git status is telling us that there is nothing to check bc there no .git folder
# let's create the .git directory manually. that should be easy enough for anyone.
mkdir .git
```

````bash
# we still get fatal not a git repo. of course.
# ⚙️ The minimum structure for a working repo to manually make a directory recognized as a basic Git repository, you need at least three things inside the .git folder:

# 1. objects/ -> folder -> all the repository data (commits, trees, blobs, tags) is stored.
```bash
# let's create the objects folder
mkdir .git/objects
```
# 2. refs/ -> folder -> the pointers to commits (like local branch heads and tags) are stored. we usually start with main these days so we create the refs/heads folder and the main branch
```bash
# let's create it
mkdir -p .git/refs/heads/main


```
# 3. HEAD -> file -> The pointer to the current branch/commit (e.g., ref: refs/heads/main).
```bash
# let's create the HEAD file
touch .git/HEAD

# we will point it to the main branch
printf "ref: refs/heads/main\n" > .git/HEAD
# so now that we told HEAD to point to refs/heads/main we have to create that structure
```

```bash
# let's disable gpg signing since it is noise for now
git config --local commit.gpgsign false
````

Who needs git init?. we didnt do git init at all and yet git status + git config are working. Success.We created the bare minimum structure for a working git repo. we can totally continue using git commands and they will work as expected from now on. This is the first big lesson of this presentation in god mode: git is just a tool that uses the .git folder to store data and requires a minimum structure to work that we just figured out.

> > > > > > > > NEXT

```bash
# let's create a blob
echo "hello ninjas" | git hash-object -w --stdin


git cat-file -t e3eb23cf0c6972a03020f1083d3ef5c921e76e84
git cat-file -p e3eb23cf0c6972a03020f1083d3ef5c921e76e84
```

```bash
# let's add the blob to staging area (aka the index)
git update-index --add --cacheinfo 100644 e3eb23cf0c6972a03020f1083d3ef5c921e76e84 ninjas.txt
```

```bash
# let's create a tree
git write-tree

git cat-file -t <hash_from_write_tree>
git cat-file -p <hash_from_write_tree>
```

```bash

git cat-file -t <hash_from_commit>
git cat-file -p <hash_from_commit>

# let's create a commit tree
git commit-tree <hash_from_write_tree> -m "Genesis commit - it all starts here"



git status
# shows new file in green and new file in staging in red bc git thinks the file doesnt exist in the index
```

_At this point a commit that is pointing to a tree that is pointing to a blob that holds the file contents hello ninjas. That my friends is the data model of git at the level of a single commit._

### Wait but why dont we have anything when we do ls?

```bash
ls

# let's cat the refs/heads/main
cat .git/refs/heads/main

# let's cat the commit hash
git rev-parse main

# or
git rev-parse HEAD

# let's update-ref which basically points the main branch to the commit. we telling git to update its reference with respect to main branch to point to the commit we just created.
git update-ref refs/heads/main <hash_from_commit>

cat .git/refs/heads/main
git rev-parse HEAD # should return the same hash since HEAD is pointing to main branch and main branch is pointing to the commit we just created.

# or we could have just done this:
printf "<hash_from_commit>\n" > .git/refs/heads/main # since it is just adding the hash to the file
```

```bash
git show <hash_from_commit>


ls
# no ninjas.txt. the actual file is missing. How is that possible? the commit does hold our file. so where is it?

# for that we need to checkout HEAD which is the commit that contains that file. checkout is usually the command that switches between branches, but in this case we are being more surgical and checkout or grab the file from the commit. I dont want to checkout HEAD. instead dash-dash is used to separate the rest of the command from the file name. and it says please visit that commit and from the path i give you, grab the file at that path and dump it into my working directory.
git checkout HEAD -- ninjas.txt
# or
git checkout <hash_from_commit> -- ninjas.txt

ls # now my working tree has ninjas.txt
```

> > > > > > > > We would never do this in real life ofc. What is cool here is that we are seeing the internal workings of git and how it stores data and hopefully giving us to confidence that it is just a machine and not a black box. it is a content-addressable file system that we have total control over if we know and understand the data model.
