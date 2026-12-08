import { Check, Plus } from "lucide-react";
import { SKILL_GROUPS } from "../lib/constants";

export function SkillPicker({
  label,
  hint,
  selected,
  onChange,
  tone = "cobalt",
}: {
  label: string;
  hint: string;
  selected: string[];
  onChange: (next: string[]) => void;
  tone?: "cobalt" | "navy";
}) {
  const toggle = (skill: string) => {
    if (selected.includes(skill)) {
      onChange(selected.filter((item) => item !== skill));
    } else {
      onChange([...selected, skill]);
    }
  };

  return (
    <fieldset className={`skill-picker skill-picker--${tone}`}>
      <legend className="sr-only">{label}</legend>
      <div className="field-label-row">
        <span className="field-label">{label}</span>
        <span className="field-count">{selected.length} selected</span>
      </div>
      <p className="field-hint">{hint}</p>
      <div className="skill-picker-groups">
        {SKILL_GROUPS.map((group) => (
          <div className="skill-picker-group" key={group.label}>
            <span className="skill-picker-caption">{group.label}</span>
            <div className="skill-chip-list">
              {group.skills.map((skill) => {
                const active = selected.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    className={`skill-chip ${active ? "is-selected" : ""}`}
                    onClick={() => toggle(skill)}
                    aria-pressed={active}
                  >
                    <span className="skill-chip-icon">
                      {active ? <Check size={11} strokeWidth={3} /> : <Plus size={11} />}
                    </span>
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
