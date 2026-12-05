/** Vision text, shared by /vision and the homepage. */
export const VISION_QUOTE =
  'I believe that stories told through the female gaze create space for more honest portrayals of human experience, fostering a deeper understanding of our world.'

export default function VisionText() {
  return (
    <div className="bio-text">
      <span className="vision-quote">
        &ldquo;{VISION_QUOTE}&rdquo;
      </span>
      <br/><br/>
      <span className="bio-text-span">
        In her work, Borbála Nagy examines the social structures that influence our lives, addressing systems of power and inequality. She aims to provoke dialogue and to reshape collective narratives.
      </span>
      <br/><br/>
      <span className="bio-text-span">
        For her, cinema is more than storytelling &ndash; it&apos;s a catalyst for reflection and change. Questions of loneliness, identity, and self-ownership frequently emerge in her movies, alongside themes of gender, migration, the impact of oppression, and the possibilities of resistance.
      </span>
      <br/><br/>
      <span className="bio-text-span">
        Her cinematic style is characterised by a calm visual language and precise compositions. Despite the weight of her subjects, she finds humor in everyday absurdities, looking at life through a lens of irony.
      </span>
    </div>
  )
}
