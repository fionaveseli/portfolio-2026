import { Tile, TileBody } from "@/components/ui/Tile";
import { TileLabel } from "@/components/ui/TileLabel";
import { toptal } from "@/content/tiles";

import { toptalBadgeHtml } from "./badge";

/** Toptal's own badge, scaled to fit the tile. */
export function ToptalTile() {
  return (
    <Tile>
      <TileBody justify="between">
        <TileLabel>{toptal.label}</TileLabel>
        <div className="absolute inset-0 grid place-items-center pt-[8cqh]">
          <div
            data-nodrag=""
            data-cur={toptal.cursor}
            className="origin-center scale-[0.55] @min-[220px]:scale-[0.72] @min-[280px]:scale-[0.88]"
            dangerouslySetInnerHTML={{ __html: toptalBadgeHtml }}
          />
        </div>
      </TileBody>
    </Tile>
  );
}
