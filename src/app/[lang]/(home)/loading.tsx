type Props = {};

// Shown while a page loads during in-app navigation. It sits here and in
// work/[slug], not in [lang]: a loading boundary above [...not-found] makes
// Next stream unknown paths with status 200 instead of 404.

// TODO: check if on top of the page, if not, show different loading animation??

const Loading: React.FC<Props> = () => {
  return (
    <section className="loading-screen relative flex min-h-screen w-full">
      <div className=" absolute inset-[--inset] z-0 bg-[--background-accent]"></div>
      <div className="wrapper  z-10 flex w-full items-center justify-stretch "></div>
    </section>
  );
};

export default Loading;
