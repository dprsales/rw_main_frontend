import { useRef, useState } from 'react'
import { Lottie, LottieInteractions, lottieInView } from 'lottie-react'

const WHILE_SEEN = [lottieInView({ amount: 0.4 })]

/**
 * The Lottie player, in a file of its own so that it is fetched only when a drawing needs it.
 * A drawing plays while a good part of it is on the screen, with the pictures it was made with (30 a
 * second in the home page drawings) and not 60, which keeps a phone free for scrolling.
 */
export default function LottiePlayer({ lottieRef, autoplay, ...props }) {
  const own = useRef(null)
  const ref = lottieRef ?? own
  const [subscriptions] = useState(() => ({ ready: () => ref.current?.animationItem?.setSubframe(false) }))
  const player = <Lottie lottieRef={ref} autoplay={false} subscriptions={subscriptions} {...props} />
  return autoplay ? <LottieInteractions interactions={WHILE_SEEN}>{player}</LottieInteractions> : player
}
