import type { ReactNode, Ref } from 'react';

/**
 * A door: wooden frame, a dark room behind it lit in the door's colour, and a
 * leaf (with panels, a brass nameplate and a knob) hinged on its left edge.
 * Used by the doors on the home page and by the hallway page transition.
 */
export default function DoorArt({
  color,
  plate,
  roomRef,
  leafRef,
  leafClassName = '',
  inside,
}: {
  color: string;
  plate: string;
  roomRef?: Ref<HTMLDivElement>;
  leafRef?: Ref<HTMLDivElement>;
  leafClassName?: string;
  /** Anything to put in the room behind the door (under the leaf). */
  inside?: ReactNode;
}) {
  return (
    <div>
      {/* frame */}
      <div className="rounded-t-[10px] bg-gradient-to-b from-[#3a332b] to-[#221e1a] p-[10px] pb-0 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
        {/* room behind the door */}
        <div
          ref={roomRef}
          className="relative aspect-[1/1.9] overflow-hidden rounded-t-[4px] bg-black [container-type:inline-size] [perspective:1400px]"
          style={{ backgroundImage: `radial-gradient(ellipse 90% 55% at 50% 100%, ${color} 0%, #000 75%)` }}
        >
          {inside}
          {/* leaf */}
          <div
            ref={leafRef}
            className={`absolute inset-0 origin-left rounded-t-[3px] [transform-style:preserve-3d] ${leafClassName}`}
            style={{
              background: `linear-gradient(100deg, ${color} 0%, ${color} 70%, rgba(0,0,0,0.25) 100%), ${color}`,
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), inset -14px 0 30px rgba(0,0,0,0.25)',
            }}
          >
            {/* raised panels */}
            <span className="absolute inset-x-[14%] top-[7%] h-[30%] rounded-[3px] border border-black/30 shadow-[inset_0_0_0_6px_rgba(255,255,255,0.03),inset_0_10px_20px_rgba(0,0,0,0.25)]" />
            <span className="absolute inset-x-[14%] bottom-[6%] top-[55%] rounded-[3px] border border-black/30 shadow-[inset_0_0_0_6px_rgba(255,255,255,0.03),inset_0_10px_20px_rgba(0,0,0,0.25)]" />
            {/* brass nameplate */}
            <span className="absolute left-1/2 top-[44%] flex w-[78%] -translate-x-1/2 -translate-y-1/2 items-center justify-between gap-1 rounded-[3px] bg-gradient-to-b from-[#e2c891] via-[#c9a96e] to-[#9c7c45] px-1.5 py-[6%] shadow-[0_2px_4px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.5)]">
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#6d5530]" />
              <span className="text-center text-[clamp(7px,4.4cqw,15px)] font-bold uppercase leading-tight tracking-[0.12em] text-[#2b2113]">{plate}</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#6d5530]" />
            </span>
            {/* knob */}
            <span className="absolute right-[8%] top-[52%] h-[14px] w-[14px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#f3e0b0,#c9a96e_45%,#7a5f33)] shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
          </div>
        </div>
      </div>
      {/* threshold */}
      <div className="h-2 rounded-b-[4px] bg-[#2a2520]" />
    </div>
  );
}
