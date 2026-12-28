"use client";

import { useId, useState } from "react";

export default function CompanyName({ children }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  function show(button) {
    const { left, width } = button.getBoundingClientRect();
    const half = Math.min(128, window.innerWidth / 2 - 16);
    const center = Math.max(16 + half, Math.min(left + width / 2, window.innerWidth - 16 - half));
    button.parentElement.style.setProperty("--tip-center", center - left + "px");
    setOpen(true);
  }

  return <span className="company-name" onPointerLeave={event => {
    if (event.pointerType === "mouse") setOpen(false);
  }}>
    <button type="button" aria-describedby={id}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") show(event.currentTarget);
      }}
      onFocus={event => {
        if (event.currentTarget.matches(":focus-visible")) show(event.currentTarget);
      }}
      onBlur={() => setOpen(false)}
      onClick={event => {
        event.currentTarget.focus();
        show(event.currentTarget);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") setOpen(false);
      }}>
      {children}
    </button>
    <span role="tooltip" id={id} hidden={!open}>TMUS Global Solutions, a subsidiary of T-Mobile US</span>
  </span>;
}
