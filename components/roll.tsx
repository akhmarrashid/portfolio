// An amount whose digits roll when they change, like a price on a till. Only the digits that differ move.
export function Roll({ text }: { text: string }) {
  const letters = [...text];
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex overflow-clip">
        {letters.map((letter, index) => (
          // Counted from the right, so the cents stay cents when a digit is added in front.
          <span key={`${letters.length - index}${letter}`} className="roll">
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}
