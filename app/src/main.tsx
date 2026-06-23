import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/app.css";
import { ScenePlayer } from "./ScenePlayer";
import type { Presentation, SceneContent } from "./types";

// The creator-authored JSON model. Content is written once; each
// presentation restyles it without touching a word. Swap the import set
// to drive a different scene or add a new mode.
import sceneData from "./data/scene.ember-altar.json";
import classicStage from "./data/present.classic-stage.json";
import narrative from "./data/present.narrative.json";
import spotlight from "./data/present.spotlight.json";

// JSON imports widen tuples to number[] and string literals to string, so
// we assert through `unknown` to the authored model types.
const content = sceneData as unknown as SceneContent;

// Order here = order in the Director menu. The first is the default.
const presentations: Record<string, Presentation> = {
  "classic-stage": classicStage as unknown as Presentation,
  narrative: narrative as unknown as Presentation,
  spotlight: spotlight as unknown as Presentation,
};

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <div style={{ position: "fixed", inset: 0 }}>
      <ScenePlayer content={content} presentations={presentations} initialPresentId="classic-stage" />
    </div>
  </React.StrictMode>,
);
