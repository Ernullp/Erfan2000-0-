import StoryCircles from "../StoryCircles";

// todo: remove mock functionality
const mockStories = [
  { id: "1", name: "لورآل پاریس", image: "https://logo.clearbit.com/loreal.com", isNew: true },
  { id: "2", name: "نوتروژنا", image: "https://logo.clearbit.com/neutrogena.com", isNew: true },
  { id: "3", name: "میبلین", image: "https://logo.clearbit.com/maybelline.com" },
  { id: "4", name: "نیوآ", image: "https://logo.clearbit.com/nivea.com" },
  { id: "5", name: "اوسرین", image: "https://logo.clearbit.com/eucerin.com", isNew: true },
  { id: "6", name: "رولون", image: "https://logo.clearbit.com/revlon.com" },
  { id: "7", name: "ایسنس", image: "https://logo.clearbit.com/essence.eu" },
  { id: "8", name: "کیکو میلانو", image: "https://logo.clearbit.com/kikocosmetics.com" },
  { id: "9", name: "نیکس", image: "https://logo.clearbit.com/nyxcosmetics.com", isNew: true },
  { id: "10", name: "فلورمار", image: "https://logo.clearbit.com/flormar.com" },
];

export default function StoryCirclesExample() {
  return (
    <StoryCircles 
      stories={mockStories} 
      onStoryClick={(story) => console.log("استوری:", story.name)}
    />
  );
}
