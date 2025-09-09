import { useEffect, useState } from "react";
import type { Schema } from "../amplify/data/resource";
import { generateClient } from "aws-amplify/data";
import { Auth } from "./components/Auth";

//const client = generateClient<Schema>();

function App() {
  return (
    <>
    <Auth />
    </>
  );
}

export default App;
