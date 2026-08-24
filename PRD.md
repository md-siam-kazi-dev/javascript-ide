# PRD — Simple JavaScript Online IDE (V1)

## 1. Product Overview

Build a simple browser-based JavaScript IDE focused on writing and executing JavaScript code.

The first version should intentionally remain lightweight. It should provide a clean coding experience without backend services, authentication, project management, or server-side code execution.

### Core experience

```text
┌─────────────────────────────────────────────────────────┐
│ JavaScript IDE                         ☀ / ☾   ▶ Run   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  1 │ const name = "Siam";                               │
│  2 │ console.log(name);                                 │
│  3 │                                                     │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ Output                                                  │
│                                                         │
│ > Siam                                                  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

# 2. Goals

The V1 product should:

* Provide a dedicated JavaScript code editor.
* Allow users to write JavaScript.
* Automatically insert matching brackets.
* Place the cursor correctly between automatically inserted brackets.
* Provide a Run button.
* Execute JavaScript in the browser.
* Display `console.log()` output in an output panel.
* Display JavaScript runtime errors clearly.
* Support light and dark themes.
* Use a polished shadcn/ui-inspired interface.
* Provide JavaScript syntax highlighting.
* Avoid code suggestions/autocomplete.
* Avoid variable, function, method, and property suggestions.
* Feel simple and fast.

---

# 3. Non-Goals

The following features are intentionally excluded from V1:

* User authentication
* Backend API
* Database
* Cloud project saving
* File system
* Multiple files
* npm packages
* Node.js APIs
* Server-side JavaScript execution
* AI coding assistant
* Code completion
* IntelliSense
* Variable suggestions
* Method suggestions
* Function suggestions
* Multi-user collaboration
* Git integration
* Terminal
* Package installation
* Project management

---

# 4. Technology Stack

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

## Code Editor

Use **Monaco Editor** or an equivalent browser-based code editor.

The editor must support:

* JavaScript syntax highlighting
* Line numbers
* Cursor movement
* Bracket matching
* Automatic bracket insertion
* Theme support
* Code selection
* Copy/paste
* Keyboard shortcuts

---

# 5. Application Structure

The application should contain one main page.

```text
app/
├── page.tsx
├── layout.tsx
└── globals.css
```

Suggested component structure:

```text
components/
├── ide/
│   ├── editor.tsx
│   ├── editor-toolbar.tsx
│   ├── output-panel.tsx
│   └── theme-toggle.tsx
└── ui/
    └── shadcn components
```

---

# 6. Main UI

The interface should have three major areas:

```text
┌──────────────────────────────────────────────┐
│ Header / Toolbar                             │
├──────────────────────────────────────────────┤
│                                              │
│              Code Editor                     │
│                                              │
├──────────────────────────────────────────────┤
│ Output                                       │
│                                              │
└──────────────────────────────────────────────┘
```

## Header

The header should contain:

### Left side

* Product name/logo
* Example: `JS Playground`

### Right side

* Theme switch
* Run button

The Run button should use a shadcn/ui Button component.

Example:

```text
[ JS Playground ]                         [☾] [▶ Run]
```

---

# 7. Code Editor

The editor is the primary component.

It should provide a clean coding environment similar to a lightweight VS Code editor.

## Required features

### Line numbers

Example:

```text
1 │ const name = "Siam";
2 │ console.log(name);
3 │
```

### JavaScript syntax highlighting

Different JavaScript elements should have visually distinct colors.

For example:

```js
const user = {
    name: "Siam",
    age: 22
};

console.log(user);
```

The editor should visually distinguish:

* Keywords
* Strings
* Numbers
* Functions
* Variables
* Operators
* Comments
* Object/property names
* Boolean values
* `null` / `undefined`

The exact colors should work with both light and dark themes.

---

# 8. Automatic Bracket Insertion

The editor must automatically insert matching characters.

## Square brackets

When the user types:

```text
[
```

the editor should automatically insert:

```text
[]
```

The cursor must be placed between them:

```text
[|]
```

Where `|` represents the cursor.

---

## Parentheses

When the user types:

```text
(
```

automatically insert:

```text
()
```

Cursor:

```text
(|)
```

---

## Curly braces

When the user types:

```text
{
```

automatically insert:

```text
{}
```

Cursor:

```text
{|}
```

---

## Quotes

When the user types:

```text
"
```

automatically insert:

```text
""
```

Cursor:

```text
"|" 
```

Likewise for:

```text
'
```

Result:

```text
'|'
```

---

## Backticks

When the user types:

```text
`
```

automatically insert:

```text
``
```

Cursor:

```text
`|`
```

---

# 9. Closing Bracket Behavior

The editor should intelligently handle closing characters.

Example:

```text
(
```

automatically creates:

```text
(|)
```

If the user then types:

```text
)
```

the editor should not create:

```text
(|))
```

Instead, it should move over the existing closing bracket:

```text
()
 ^
cursor
```

The same behavior should apply to:

* `)`
* `]`
* `}`
* `'`
* `"`
* `` ` ``

---

# 10. No Code Suggestions

The IDE should intentionally **not provide autocomplete suggestions**.

For example, if the user writes:

```js
con
```

the editor should **not** show:

```text
console
constructor
confirm
...
```

Similarly, when the user writes:

```js
user.
```

it should not show:

```text
name
age
toString
...
```

The following features should be disabled:

* IntelliSense
* Suggest widget
* Variable completion
* Function completion
* Method completion
* Property completion
* Snippets
* Parameter hints
* Word suggestions

The user should have a clean editor without suggestion popups.

---

# 11. Run Button

When the user clicks:

```text
▶ Run
```

the application should execute the JavaScript code currently inside the editor.

Example input:

```js
const a = 10;
const b = 20;

console.log(a + b);
```

Output:

```text
30
```

---

# 12. Browser-Based Execution

V1 should execute JavaScript entirely in the browser.

No backend is required.

Basic architecture:

```text
Editor
   ↓
JavaScript source
   ↓
Browser JavaScript runtime
   ↓
Captured console output
   ↓
Output panel
```

The implementation may use a controlled execution mechanism such as `Function` for the initial prototype.

The implementation must not expose server-side resources because there is no server-side execution in V1.

---

# 13. Console Output

The output panel should display:

* `console.log()`
* `console.info()`
* `console.warn()`
* `console.error()`

Example:

```js
console.log("Hello");
console.warn("Warning");
console.error("Something went wrong");
```

Output:

```text
Hello
Warning
Something went wrong
```

Different output types should have visually distinguishable styling.

---

# 14. Runtime Errors

If JavaScript produces an error, the application should catch it and display it inside the output panel.

Example:

```js
console.log(user.name);
```

If `user` does not exist:

```text
ReferenceError: user is not defined
```

The application should not crash.

The IDE should remain usable after an error.

The user should be able to edit the code and press Run again.

---

# 15. Clear Output

The output panel should have a way to clear previous results.

Example:

```text
Output                              Clear
──────────────────────────────────────────
30
Hello
```

Clicking **Clear** should remove all output.

---

# 16. Default Code

When the application first loads, the editor should contain a small JavaScript example.

Suggested default:

```js
const message = "Hello, JavaScript!";

console.log(message);
```

The user can immediately click **Run** and see:

```text
Hello, JavaScript!
```

---

# 17. Theme System

The IDE must support:

* Light theme
* Dark theme

The theme switch should be located in the top toolbar.

Example:

```text
☀ Light
🌙 Dark
```

or a compact icon button.

The theme should affect:

* Application background
* Editor background
* Editor syntax colors
* Text
* Borders
* Buttons
* Output panel
* Scrollbars

The design should follow the visual philosophy of **shadcn/ui**.

---

# 18. Design System

Use shadcn/ui components where appropriate.

Primary UI components:

* Button
* Separator
* Tooltip
* Dropdown/Menu if needed

Avoid unnecessary UI components.

The application should feel:

* Minimal
* Modern
* Developer-focused
* Clean
* Responsive
* Fast

Avoid excessive gradients, animations, cards, shadows, and decorative elements.

---

# 19. Code Color Variation

JavaScript syntax highlighting should have clear visual variation.

Recommended categories:

```text
Keywords       → distinct keyword color
Strings        → distinct string color
Numbers        → distinct number color
Comments       → muted color
Functions      → distinct function color
Variables      → normal text color
Operators      → normal/mildly emphasized
Booleans       → distinct value color
Constants      → distinct value color
```

The exact colors should be chosen to maintain readability and accessibility in both themes.

Do not make every token excessively bright.

---

# 20. Responsive Design

The IDE should work on:

* Desktop
* Laptop
* Tablet
* Mobile

Desktop:

```text
┌───────────────────────────────┐
│ Toolbar                       │
├───────────────────────────────┤
│ Editor                        │
│                               │
│                               │
├───────────────────────────────┤
│ Output                        │
└───────────────────────────────┘
```

On smaller screens:

* Toolbar remains usable.
* Editor remains horizontally scrollable when necessary.
* Output remains accessible.
* Run button remains easy to access.
* Theme toggle remains accessible.

---

# 21. Keyboard Behavior

The editor should support normal coding shortcuts.

Required:

* `Ctrl/Cmd + A` — Select all
* `Ctrl/Cmd + C` — Copy
* `Ctrl/Cmd + X` — Cut
* `Ctrl/Cmd + V` — Paste
* `Ctrl/Cmd + Z` — Undo
* `Ctrl/Cmd + Shift + Z` — Redo

Optional:

* `Ctrl/Cmd + Enter` — Run code

If `Ctrl/Cmd + Enter` is implemented, it should perform the same action as clicking the Run button.

---

# 22. State Management

V1 does not require a complex state management library.

React state is sufficient.

Minimum state:

```text
code
output
isRunning
theme
```

Example conceptual state:

```text
code       → current editor content
output     → console messages
isRunning  → execution state
theme      → light/dark
```

---

# 23. Local Persistence

Optional but recommended for V1:

Use `localStorage` to preserve the user's current code.

When the user refreshes the page:

```text
Browser refresh
      ↓
Load saved code
      ↓
Restore editor
```

No database is required.

Do not add login or cloud saving.

---

# 24. Performance Requirements

The IDE should:

* Load quickly.
* Keep typing responsive.
* Avoid unnecessary React re-renders.
* Avoid expensive operations on every keystroke.
* Execute code only when the user presses Run.
* Not show suggestion popups while typing.

---

# 25. Error Handling

The application should handle:

### Syntax errors

```js
const x =
```

Display the JavaScript error instead of crashing.

### Runtime errors

```js
throw new Error("Test error");
```

Display the error in Output.

### Empty code

If the editor is empty and the user presses Run:

```text
No code to execute.
```

---

# 26. V1 Acceptance Criteria

The product is considered complete when:

* [ ] Next.js application runs successfully.
* [ ] shadcn/ui is configured.
* [ ] JavaScript editor is visible.
* [ ] Line numbers are visible.
* [ ] JavaScript syntax highlighting works.
* [ ] `[` automatically creates `[]`.
* [ ] `(` automatically creates `()`.
* [ ] `{` automatically creates `{}`.
* [ ] Quotes automatically create matching quotes.
* [ ] Cursor is positioned between matching characters.
* [ ] Existing closing brackets are skipped instead of duplicated.
* [ ] Code suggestions do not appear.
* [ ] Variable suggestions do not appear.
* [ ] Method suggestions do not appear.
* [ ] Run button executes JavaScript.
* [ ] `console.log()` output appears in the output panel.
* [ ] Errors appear in the output panel.
* [ ] Output can be cleared.
* [ ] Light theme works.
* [ ] Dark theme works.
* [ ] Syntax highlighting works correctly in both themes.
* [ ] UI follows shadcn/ui design principles.
* [ ] Application works on desktop and mobile.
* [ ] No backend is required.
* [ ] No database is required.

---

# 27. Future Versions

These features should be considered only after V1 is stable.

## V2

* Save projects
* Multiple files
* File explorer
* Tabs
* Local project storage
* Better error display

## V3

* Go backend
* PostgreSQL
* Authentication
* Cloud projects
* Shareable project URLs

## V4

* Server-side JavaScript execution
* Sandboxed containers
* Execution timeout
* Resource limits
* Secure isolation

## V5

* WebSockets
* Live collaboration
* Multiplayer editing
* Cursor presence
* Real-time code sharing

---

# 28. Final V1 Architecture

```text
                  JavaScript IDE V1

┌─────────────────────────────────────────────┐
│                  Next.js                    │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │              Toolbar                  │  │
│  │  JS Playground          Theme  ▶ Run │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │            Monaco Editor              │  │
│  │                                       │  │
│  │  1 const message = "Hello";           │  │
│  │  2 console.log(message);              │  │
│  │  3                                    │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │ Output                       Clear     │  │
│  │                                       │  │
│  │ Hello                                 │  │
│  └───────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘

                No Backend
                No Database
                No Auth
                No Cloud
```

**Core principle:** V1 should be a **small, polished JavaScript playground**, not a full Replit clone. Keep the scope narrow and make the editor experience excellent first.
