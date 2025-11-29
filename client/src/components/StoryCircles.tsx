import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Story {
  id: string;
  name: string;
  image: string;
  isNew?: boolean;
}

interface StoryCirclesProps {
  stories: Story[];
  onStoryClick?: (story: Story) => void;
}

export default function StoryCircles({ stories, onStoryClick }: StoryCirclesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative py-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative">
          {/* Scroll buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 shadow-md rounded-full hidden sm:flex"
            onClick={() => scroll("right")}
            data-testid="button-scroll-right"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 dark:bg-gray-800/80 shadow-md rounded-full hidden sm:flex"
            onClick={() => scroll("left")}
            data-testid="button-scroll-left"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          {/* Stories container */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-2 sm:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {stories.map((story) => (
              <button
                key={story.id}
                onClick={() => {
                  onStoryClick?.(story);
                  console.log("استوری انتخاب شد:", story.name);
                }}
                className="flex flex-col items-center gap-2 flex-shrink-0 group"
                data-testid={`button-story-${story.id}`}
              >
                <div className={`relative p-1 rounded-full bg-gradient-to-br from-fuchsia via-purple-500 to-gold ${story.isNew ? "animate-pulse-soft" : ""}`}>
                  <div className="bg-white dark:bg-gray-900 rounded-full p-0.5">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-peach-light">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(story.name)}&background=D946EF&color=fff&size=80`;
                        }}
                      />
                    </div>
                  </div>
                  {story.isNew && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-fuchsia text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      جدید
                    </span>
                  )}
                </div>
                <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-200 text-center max-w-[80px] truncate">
                  {story.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
