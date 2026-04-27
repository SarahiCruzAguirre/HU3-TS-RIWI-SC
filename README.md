# UI Components — HU3

React + TypeScript component library with **Button**, **Badge**, and **Card** — all fully typed.

---

## Getting started

```bash
# Enter the inner folder after unzipping
cd ui-components

npm install
npm run dev
```

Open **http://localhost:5173**.

---

## Project structure

```
src/
├── components/
│   ├── Button.tsx     # Reusable button with variant / size / icons
│   ├── Badge.tsx      # Status pill with optional icon
│   ├── Card.tsx       # Container card that integrates Badge + Button
│   └── index.ts       # Barrel export
├── App.tsx            # Full showcase with 6 demo cards
└── App.css            # Global styles (blue / yellow / green / white palette)
```

---

## Component API

### `<Button />`

| Prop | Type | Default | Required |
|------|------|---------|----------|
| `text` | `string` | — | ✅ |
| `variant` | `"primary" \| "secondary" \| "danger"` | `"primary"` | — |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | — |
| `disabled` | `boolean` | `false` | — |
| `loading` | `boolean` | `false` | — |
| `leftIcon` | `React.ReactNode` | — | — |
| `rightIcon` | `React.ReactNode` | — | — |
| `onClick` | `() => void` | — | — |

```tsx
<Button text="Save" variant="primary" size="md" leftIcon="💾" onClick={() => {}} />
<Button text="Delete" variant="danger" />
<Button text="Loading…" loading />
```

---

### `<Badge />`

| Prop | Type | Default | Required |
|------|------|---------|----------|
| `label` | `string` | — | ✅ |
| `status` | `"success" \| "warning" \| "info" \| "error" \| "neutral"` | `"neutral"` | — |
| `icon` | `React.ReactNode` | — | — |

```tsx
<Badge label="Active"   status="success" icon="✦" />
<Badge label="Pending"  status="warning" />
<Badge label="Archived" status="neutral" />
```

---

### `<Card />`

| Prop | Type | Default | Required |
|------|------|---------|----------|
| `title` | `string` | — | ✅ |
| `type` | `"green" \| "white" \| "black"` | — | ✅ |
| `imageUrl` | `string` | — | — |
| `description` | `string` | — | — |
| `footer` | `React.ReactNode` | — | — |
| `children` | `React.ReactNode` | — | — |

Badges go in `children`; a Button typically goes in `footer`.

```tsx
<Card
  title="My Service"
  type="green"
  description="A short description."
  footer={<Button text="Open" variant="primary" size="sm" />}
>
  <Badge label="Healthy" status="success" icon="✦" />
</Card>
```

---

## Build for production

```bash
npm run build
# output → /dist
```

## Upload to GitHub

```bash
git init
git add .
git commit -m "feat: Button, Badge and Card reusable components"
git remote add origin https://github.com/<your-user>/ui-components.git
git push -u origin main
```
