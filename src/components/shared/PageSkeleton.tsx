/** Placeholder while a dynamic route's content streams in after a client navigation. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="container-x animate-pulse pb-24 pt-14">
      <div className="h-3 w-40 rounded-full bg-paper-2" />
      <div className="mt-10 h-14 w-[min(640px,90%)] rounded-2xl bg-paper-2" />
      <div className="mt-4 h-14 w-[min(480px,70%)] rounded-2xl bg-paper-2" />
      <div className="mt-8 h-4 w-[min(520px,80%)] rounded-full bg-paper-2" />
      <div className="mt-3 h-4 w-[min(440px,65%)] rounded-full bg-paper-2" />
      <div className="mt-12 h-[360px] rounded-[28px] bg-paper-2" />
    </div>
  );
}
