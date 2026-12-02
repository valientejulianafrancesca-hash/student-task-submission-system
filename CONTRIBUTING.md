# 4. CONTRIBUTING.md - Git Collaboration Guidelines

This document establishes the Git collaboration guidelines for the development of the **Student Task Submission System (STSMS)**. All team members must follow these guidelines to maintain organized teamwork, consistent version control, and smooth project integration.

## 4.1 Team Member Assignments

Each member is assigned a specific role and responsibility in the development of the system.

| Team Member | Assigned Role |
|---|---|
| Derlie | Project Lead |
| Francesca | Backend Developer |
| Cosep | Frontend Developer |
| Marylou | Developer 1 |
| Pulao | Developer 2 |
| Vivas | Developer 3 |
| Levi | Developer 4 |
| Samantha | Quality Assurance (QA) |
| Sam | Quality Assurance (QA) |

### Roles and Responsibilities

- **Derlie – Project Lead:** Oversees project development, coordinates team members, monitors progress, and manages code integration.
- **Francesca – Backend Developer:** Handles server-side functionality, database operations, and application logic.
- **Cosep – Frontend Developer:** Develops the user interface, page layouts, and frontend functionality.
- **Marylou, Pulao, Vivas, and Levi – Developers:** Implement their assigned system modules, develop features, and test their contributions.
- **Samantha and Sam – QA:** Test system functionalities, identify bugs, verify requirements, and report errors for correction.

## 4.2 Branch Naming Conventions

Each team member must work on their assigned development branch to avoid modifying the main project directly.

### Main Branches

| Branch | Purpose |
|---|---|
| `main` | Contains the stable and finalized version of the system. |
| `develop` | Contains integrated features for development and testing. |

### Individual Development Branches

Use the following format:

`<member-name>-development`

Examples:

- `derlie-development`
- `francesca-development`
- `cosep-development`
- `marylou-development`
- `pulao-development`
- `vivas-development`
- `levi-development`
- `samantha-development`
- `sam-development`

### Feature Branches

For individual features, use:

`feature/<feature-name>`

Examples:

- `feature/student-task-view`
- `feature/task-submission`
- `feature/submission-status-monitoring`
- `feature/faculty-task-assignment`
- `feature/user-authentication`

### Branching Rules

1. Each member must work on their assigned branch.
2. Do not directly push changes to the `main` branch.
3. Use clear and descriptive branch names.
4. Pull the latest updates before starting development.
5. Push completed work to the appropriate remote branch.
6. Submit Pull Requests when integrating changes into `develop`.

## 4.3 Commit Message Conventions

All team members must use consistent commit messages to describe their changes clearly.

### Commit Message Format

`<type>: <short description>`

### Commit Types

| Type | Description |
|---|---|
| `feat` | Adds a new feature or functionality. |
| `fix` | Fixes a bug or error. |
| `docs` | Adds or updates documentation. |
| `style` | Changes formatting or visual styling. |
| `refactor` | Improves existing code without changing functionality. |
| `test` | Adds or updates tests. |
| `chore` | Handles maintenance or configuration updates. |

### Commit Message Examples

```bash
git commit -m "feat: add student task viewing module"
git commit -m "feat: implement task submission"
git commit -m "feat: add submission status monitoring"
git commit -m "fix: correct submission validation"
git commit -m "docs: update project documentation"
git commit -m "style: improve dashboard layout"
git commit -m "test: verify submission functionality"
```

### Commit Rules

1. Use lowercase letters for commit types and descriptions.
2. Keep messages short, clear, and meaningful.
3. Describe the actual changes made.
4. Avoid vague messages such as `update`, `changes`, or `final`.
5. Commit related changes together.
6. Commit regularly to keep track of development progress.

## 4.4 Pull Request and Merging Guidelines

All completed contributions must be submitted through Pull Requests (PRs) before being integrated into the shared project.

### Pull Request Process

**Step 1: Switch to Your Assigned Branch**

```bash
git checkout your-branch-name
```

**Step 2: Update Your Branch**

```bash
git pull origin your-branch-name
```

**Step 3: Stage and Commit Changes**

```bash
git status
git add .
git commit -m "feat: describe your changes"
```

**Step 4: Push Changes to GitHub**

```bash
git push origin your-branch-name
```

**Step 5: Create a Pull Request**

1. Open the project repository on GitHub.
2. Navigate to the Pull Requests tab.
3. Click **New Pull Request**.
4. Select your development branch as the source branch.
5. Select `develop` as the target branch.
6. Add a descriptive title and explanation of your changes.
7. Submit the Pull Request for review.

**Step 6: Code Review**

The Project Lead or assigned reviewer must:

- Review the submitted code.
- Check whether the changes meet project requirements.
- Verify that the implemented features work correctly.
- Identify errors or possible conflicts.
- Request revisions when necessary.
- Approve the Pull Request when it is ready.

The QA members may also test the submitted features and report any issues.

**Step 7: Merge the Pull Request**

1. Resolve any merge conflicts.
2. Ensure that the Pull Request has been reviewed and approved.
3. Merge the changes into `develop`.
4. Test the integrated system.
5. Merge the approved and tested `develop` branch into `main` for the final release.

### Pull Request and Merging Rules

1. All contributions must go through Pull Requests.
2. Do not directly push changes to `main`.
3. Pull Requests must have clear titles and descriptions.
4. Test changes before submitting them.
5. Resolve merge conflicts before merging.
6. Obtain the required approval before merging.
7. Do not merge unfinished or untested features.

---

**End of Git Collaboration Guidelines**
