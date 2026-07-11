import { useState } from "react";
import PromptInput from "../components/PromptInput";
import ExamplePrompts from "../components/ExamplePrompts";
import LoadingState from "../components/LoadingState";
import ResultCard from "../components/ResultCard";
import ErrorMessage from "../components/ErrorMessage";
import { generateImage } from "../services/imageAPI";

const Home = () => {
  const [prompt, setPrompt]     = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]       = useState("");

  // Fill the textarea with a clicked example prompt
  const handleExampleSelect = (exampleText) => {
    setPrompt(exampleText);
    setError("");
  };

  // Core generation logic
  const handleGenerate = async () => {
    if (prompt.trim() === "") {
      setError("Please enter a prompt.");
      return;
    }

    setError("");
    setImageUrl(null);
    setIsLoading(true);

    try {
      const data = await generateImage(prompt);
      setImageUrl(data.imageUrl);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Clear the result and let the user generate again
  const handleReset = () => {
    setImageUrl(null);
    setError("");
    // Keep the prompt so the user can modify it easily
  };

  return (
    <main className="main-container">

      <PromptInput
        prompt={prompt}
        onChange={(val) => {
          setPrompt(val);
          if (error) setError("");
        }}
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />

      {/* Error message shown below the input */}
      {error && <ErrorMessage message={error} />}

      {/* Loading state */}
      {isLoading && <LoadingState />}

      {/* Result card — only shown when we have an image */}
      {imageUrl && !isLoading && (
        <ResultCard
          imageUrl={imageUrl}
          prompt={prompt}
          onReset={handleReset}
        />
      )}

      {/* Divider + example prompts only shown when no result / not loading */}
      {!isLoading && !imageUrl && (
        <>
          <hr className="divider" />
          <ExamplePrompts onSelect={handleExampleSelect} />
        </>
      )}

    </main>
  );
};

export default Home;
