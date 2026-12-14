'use client'

import { useState } from 'react'

const stages = [
  ['Input', 'A customer request or contact file starts the workflow.'],
  ['API', 'An integration validates the incoming request and maps its fields.'],
  ['AI processing', 'A language model generates a draft using the supplied context.'],
  ['Automation', 'A queue schedules the next action and handles retries.'],
  ['Database', 'The application records the outcome for later steps.'],
  ['Output', 'The team receives a reply, an update or a campaign result.'],
]

export function Workflow() {
  const [active, setActive] = useState(0)
  return (
    <figure className="workflow">
      <figcaption className="console-label">Inside an automation workflow</figcaption>
      <div className="workflow-stages">{stages.map(([name], i) =>
        <button key={name} aria-pressed={i === active} onClick={() => setActive(i)}>{name}</button>
      )}</div>
      <p aria-live="polite">{stages[active][1]}</p>
    </figure>
  )
}
