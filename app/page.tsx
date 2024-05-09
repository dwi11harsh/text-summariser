"use client";

require("dotenv").config();
import Navbar from "@/components/navbar";
import TextArea from "@/components/text-area";
import axios from "axios";
import Image from "next/image";
import { useState } from "react";

declare namespace JSX {
  interface IntrinsicElements {
    main: HTMLElement;
  }
}

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [summary, setSummary] = useState("");

  const summarizeText = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/summarize`,
        { text: inputText }
      );
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Error calling backend API:", error);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 dark:bg-sky-950">
      <Navbar />
      <TextArea />
    </main>
  );
}
