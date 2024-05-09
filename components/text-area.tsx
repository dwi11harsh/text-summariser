const TextArea = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <div className="w-full max-w-2xl">
        <label className="p-10 flex items-center justify-center text-4xl font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70  dark:text-white">
          Enter text to summarize
        </label>
        <textarea
          className="flex min-h-[80px] w-full border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 h-40 resize-none bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-md shadow-sm focus:border-sky-500 focus:ring-sky-500"
          id="text-input"
          placeholder="Type or paste your text here..."
        ></textarea>
      </div>
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-sky-900 dark:text-sky-400">
          Summarized Text
        </h2>
        <div className="prose dark:prose-invert">
          <p className="text-gray-800 dark:text-gray-200">
            This is where the summarized text will be displayed. The summary
            will be concise and well-formatted, making i
          </p>
        </div>
      </div>
    </div>
  );
};

export default TextArea;
