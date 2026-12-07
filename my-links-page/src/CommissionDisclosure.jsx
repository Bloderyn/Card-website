import { Children, useId, useState } from "react";

export function CommissionCollapse({ open, id, children }) {
  return (
    <div className="commission-collapse" data-open={open} id={id} inert={!open}>
      <div className="commission-collapse-content">{children}</div>
    </div>
  );
}

export default function CommissionDisclosure({
  children,
  className = "",
  open,
  onOpenChange,
}) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const isOpen = open ?? expanded;
  const [summary, ...content] = Children.toArray(children);

  return (
    <div className={`commission-disclosure ${className}`} data-open={isOpen}>
      <button
        aria-controls={contentId}
        aria-expanded={isOpen}
        className={`commission-disclosure-toggle ${summary.props.className ?? ""}`}
        onClick={() => (onOpenChange ?? setExpanded)(!isOpen)}
        type="button"
      >
        {summary.props.children}
      </button>
      <CommissionCollapse open={isOpen} id={contentId}>
        {content}
      </CommissionCollapse>
    </div>
  );
}
