export function SectionHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="tete">
      <h2 className="t-h2" id={`${id}-titre`}>
        {title}
      </h2>
      <p className="t-lead">{lead}</p>
    </div>
  );
}
