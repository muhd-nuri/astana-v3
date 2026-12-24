import { Icon } from "@/components/icon"
import { cn } from "@/lib/utils"

/** Words on one side, a screen or photo on the other. */
export function Pair({
  title,
  text,
  points,
  plan,
  flip,
  children,
}: {
  title: string
  text: string
  points: string[]
  plan?: string
  flip?: boolean
  children: React.ReactNode
}) {
  return (
    <div className={cn("pair", flip && "pair-flip")}>
      <div>
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        {plan && <span className="plan">{plan}</span>}
        <ul className="ticks">
          {points.map((point) => (
            <li key={point}>
              <Icon name="check" size={18} weight={2.4} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </div>
  )
}
