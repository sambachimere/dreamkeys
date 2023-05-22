import type { NextPage } from "next";
import { useState } from "react";
import Slider from "@mui/material/Slider";

type Props = {};

const PreferencesPage: NextPage = (props: Props) => {
  const [interventionAmount, setInterventionAmount] = useState("");

  return <div className="p-10 space-y-10"></div>;
};

export default PreferencesPage;
