import { CardRek, Hero } from "@/components";
import { TopBar } from "@/containers";

export const Home = () => {
  return (
    <>
      <div className="">
        <TopBar />
        <Hero />
        <CardRek />
      </div>
    </>
  );
};
