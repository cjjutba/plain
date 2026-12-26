import { ProStage } from "@/components/docs/pro-stage";

import { ProductVideo } from "./product-video";

/**
 * The Preview tab: the video of the product, or its pictures to click through, always at the size of a computer.
 * It lies on a card that runs from side to side, and keeps the size it is sharp at, half of the 2016 pixels of a
 * picture, in any window with room for it. In the dark the card is darker than most apps, so their edge shows.
 */
export function ProductPreview({ video, ...stage }: { video?: boolean } & React.ComponentProps<typeof ProStage>) {
  return (
    <div className="rounded-[20px] bg-fill p-4 sm:rounded-[24px] sm:p-10 lg:px-16 lg:py-20 dark:bg-surface">
      <div className="mx-auto max-w-[1008px]">{video ? <ProductVideo name={stage.product!} title={stage.title} /> : <ProStage {...stage} size="desktop" />}</div>
    </div>
  );
}
