type ProjectStatus = "completed" | "published" | "inprogress";

interface StatusBadgeProps {
  status: string; // 👈 important
}

const statusConfig: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  completed: {
    label: "Completed",
    className:
      "bg-foreground/10 text-foreground ring-foreground/20",
  },
  published: {
    label: "Published",
    className:
      "bg-foreground/10 text-foreground ring-foreground/20",
  },
  inprogress: {
    label: "In Progress",
    className:
      "bg-muted text-muted-foreground ring-border",
  },
};

const fallbackConfig = {
  label: "Unknown",
  className:
    "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 ring-neutral-500/20",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config =
    statusConfig[status as ProjectStatus] ?? fallbackConfig;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset
        ${config.className}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
};

export default StatusBadge;
