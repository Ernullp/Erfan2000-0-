import CountdownTimer from "../CountdownTimer";

export default function CountdownTimerExample() {
  // todo: remove mock functionality - Set end time to 8 hours from now
  const endTime = new Date(Date.now() + 8 * 60 * 60 * 1000);
  
  return (
    <CountdownTimer 
      endTime={endTime}
      title="فروش ویژه دیوانه‌وار"
      subtitle="تخفیف‌های باورنکردنی تا پایان امشب"
      onViewDeals={() => console.log("مشاهده تخفیف‌ها")}
    />
  );
}
