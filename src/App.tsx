import { useStore } from "./store/useStore";
import Hero from "./components/Hero";
import ScenarioSelector from "./components/ScenarioSelector";
import PromptInput from "./components/PromptInput";
import VideoLengthSelector from "./components/VideoLengthSelector";
import LoadingProgress from "./components/LoadingProgress";
import VideoResult from "./components/VideoResult";

export default function App() {
  const currentScreen = useStore((state) => state.currentScreen);

  return (
    <div className="App">
      {currentScreen === "hero" && <Hero />}
      {currentScreen === "scenario" && <ScenarioSelector />}
      {currentScreen === "prompt" && <PromptInput />}
      {currentScreen === "length" && <VideoLengthSelector />}
      {currentScreen === "loading" && <LoadingProgress />}
      {currentScreen === "result" && <VideoResult />}
    </div>
  );
}
