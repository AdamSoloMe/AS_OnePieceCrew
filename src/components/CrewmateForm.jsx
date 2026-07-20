import { useState } from 'react'
import {
  CREW_ROLES,
  WEAPONS_BY_ROLE,
  DEVIL_FRUIT_TYPES,
  HAKI_TYPES,
} from '../constants'

const DEFAULT_VALUES = {
  name: '',
  crew_role: CREW_ROLES[0],
  weapon: WEAPONS_BY_ROLE[CREW_ROLES[0]][0],
  devil_fruit_type: DEVIL_FRUIT_TYPES[0],
  haki_type: HAKI_TYPES[0],
  bounty: 0,
  origin: '',
  bio: '',
}

function ButtonGroup({ label, options, value, onChange }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="button-group">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`option-button ${value === option ? 'selected' : ''}`}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function CrewmateForm({
  initialValues,
  onSubmit,
  submitLabel,
  onDelete,
}) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES, ...initialValues })

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function handleRoleChange(role) {
    setValues((prev) => ({
      ...prev,
      crew_role: role,
      weapon: WEAPONS_BY_ROLE[role][0],
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({ ...values, bounty: Number(values.bounty) || 0 })
  }

  return (
    <form className="crewmate-form" onSubmit={handleSubmit}>
      <div className="field">
        <label className="field-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="e.g. Monkey D. Luffy"
          required
        />
      </div>

      <ButtonGroup
        label="Crew Role"
        options={CREW_ROLES}
        value={values.crew_role}
        onChange={handleRoleChange}
      />

      <ButtonGroup
        label="Signature Weapon"
        options={WEAPONS_BY_ROLE[values.crew_role]}
        value={values.weapon}
        onChange={(v) => updateField('weapon', v)}
      />

      <ButtonGroup
        label="Devil Fruit Type"
        options={DEVIL_FRUIT_TYPES}
        value={values.devil_fruit_type}
        onChange={(v) => updateField('devil_fruit_type', v)}
      />

      <ButtonGroup
        label="Haki Type"
        options={HAKI_TYPES}
        value={values.haki_type}
        onChange={(v) => updateField('haki_type', v)}
      />

      <div className="field">
        <label className="field-label" htmlFor="bounty">
          Bounty (berries)
        </label>
        <input
          id="bounty"
          type="number"
          min="0"
          value={values.bounty}
          onChange={(e) => updateField('bounty', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="origin">
          Origin / Home Sea
        </label>
        <input
          id="origin"
          type="text"
          value={values.origin}
          onChange={(e) => updateField('origin', e.target.value)}
          placeholder="e.g. East Blue"
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="bio">
          Bio
        </label>
        <textarea
          id="bio"
          value={values.bio}
          onChange={(e) => updateField('bio', e.target.value)}
          rows={4}
          placeholder="Tell their story..."
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-button">
          {submitLabel}
        </button>
        {onDelete && (
          <button type="button" className="danger-button" onClick={onDelete}>
            Delete Crewmate
          </button>
        )}
      </div>
    </form>
  )
}
