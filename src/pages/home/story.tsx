import { TextReveal } from "../../components/magicui/text-reveal";

function Story() {
  return (
    <>
      <div className="wrapper w-full">
        <div className="story">
          <div className="flex bg-[url('/homepage/story/storybg.webp')] bg-cover bg-center h-[200vh] items-center justify-center dark:bg-black relative w-full">
            <div className="absolute h-full w-full top-0 left-0 bg-home opacity-95">
            </div>
            <TextReveal className="px-4 md:px-8 lg:px-12">
              inspired by the evolution of the classic donut, brings a unique Himalayan twist to this global favorite.&nbsp;Nestled in Namche Bazaar, it crafts artisanal donuts using locally sourced yak milk, organic honey, and hand-ground Himalayan spices.
            </TextReveal>
          </div>
        </div>
      </div>
    </>
  )
}

export default Story