import HeroBanner from "./Components/Banner";
import ContractPage from "./Components/Contract";
import Education from "./Components/Education";
import Projects from "./Components/Projects";
import Skills from "./Components/Skill";
import WhyHireMe from "./Components/WhyHireMe";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <WhyHireMe/>
      <Projects />
      <ContractPage/>
      <Skills/>
      <Education/>
    </main>
  );
}
