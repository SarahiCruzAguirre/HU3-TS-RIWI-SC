import React, { useState } from "react";
import { Button, Badge, Card } from "./components";
import "./App.css";

// ── Demo data ────────────────────────────────────────────────
// Each entry maps to one Card in the grid
const cardData = [
  {
    id: 1,
    title: "Cloud Infrastructure",
    type: "white" as const,
    description: "Auto-scaling clusters with 99.9% uptime SLA across all regions.",
    imageUrl: "https://images.unsplash.com/photo-1667984390527-850f63192709?w=400&q=80",
    badge: { label: "Operational", status: "success" as const, icon: "✦" },
    button: { text: "View dashboard", variant: "primary" as const },
  },
  {
    id: 2,
    title: "Security Audit",
    type: "black" as const,
    description: "Quarterly penetration tests and automated CVE scanning.",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80",
    badge: { label: "In review", status: "warning" as const, icon: "◈" },
    button: { text: "See report", variant: "secondary" as const },
  },
  {
    id: 3,
    title: "Data Pipeline",
    type: "green" as const,
    description: "Real-time ETL processing 4 M events per minute with zero data loss.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    badge: { label: "Live", status: "info" as const, icon: "▸" },
    button: { text: "Inspect logs", variant: "primary" as const },
  },
  {
    id: 4,
    title: "API Gateway",
    type: "white" as const,
    description: "Rate-limited REST & GraphQL endpoints with OAuth 2.0 support.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80",
    badge: { label: "Degraded", status: "error" as const, icon: "⬡" },
    button: { text: "Restart service", variant: "danger" as const },
  },
  {
    id: 5,
    title: "ML Training Jobs",
    type: "black" as const,
    description: "GPU cluster orchestration for distributed model training workloads.",
    imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
    badge: { label: "Queued", status: "neutral" as const, icon: "◎" },
    button: { text: "Schedule run", variant: "secondary" as const },
  },
  {
    id: 6,
    title: "CDN Edge Nodes",
    type: "green" as const,
    description: "300+ PoPs delivering static assets in under 20 ms globally.",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&q=80",
    badge: { label: "Healthy", status: "success" as const, icon: "✦" },
    button: { text: "Purge cache", variant: "primary" as const },
  },
];

// ── App ───────────────────────────────────────────────────────
const App: React.FC = () => {
  // Track which card button was last clicked to show feedback
  const [lastClicked, setLastClicked] = useState<number | null>(null);

  return (
    <div className="app">
      {/* Page header */}
      <header className="page-header">
        <div className="header-inner">
          <span className="logo-mark">◈</span>
          <div>
            <h1 className="page-title">Component Library</h1>
            <p className="page-subtitle">Button · Badge · Card — typed with TypeScript</p>
          </div>
        </div>

        {/* Size demo row for Button */}
        <div className="button-demo-row">
          <Button text="Small" size="sm" leftIcon="→" />
          <Button text="Medium" size="md" variant="secondary" />
          <Button text="Large" size="lg" variant="danger" rightIcon="⬡" />
          <Button text="Loading…" loading />
          <Button text="Disabled" disabled />
        </div>

        {/* Badge status strip */}
        <div className="badge-demo-row">
          <Badge label="Success" status="success" icon="✦" />
          <Badge label="Warning" status="warning" icon="◈" />
          <Badge label="Info"    status="info"    icon="▸" />
          <Badge label="Error"   status="error"   icon="⬡" />
          <Badge label="Neutral" status="neutral" icon="◎" />
        </div>
      </header>

      {/* Card grid */}
      <main className="card-grid">
        {cardData.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            type={item.type}
            imageUrl={item.imageUrl}
            description={item.description}
            footer={
              <Button
                text={lastClicked === item.id ? "Done ✓" : item.button.text}
                variant={item.button.variant}
                size="sm"
                onClick={() => setLastClicked(item.id)}
              />
            }
          >
            {/* Badge lives inside the Card's children slot */}
            <Badge
              label={item.badge.label}
              status={item.badge.status}
              icon={item.badge.icon}
            />
          </Card>
        ))}
      </main>
    </div>
  );
};

export default App;
