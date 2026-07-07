import { useState } from "react";

import Header from "../components/Header";
import ResearchSetup from "../components/ResearchSetup";

function Home() {

  const [result, setResult] = useState(null);

  return (
    <>

      <Header />

      <ResearchSetup
        setResult={setResult}
      />

      {result && (

        <div style={{ padding: "30px" }}>

          <h2>Literature Review</h2>

          <p>{result.literature_review}</p>

          <hr />

          <h2>Cross Paper Analysis</h2>

          <p>{result.cross_paper_analysis}</p>

          <hr />

          <h2>Research Gaps</h2>

          <p>{result.research_gaps}</p>

        </div>

      )}

    </>
  );
}

export default Home;