const Navbar = () => {
  return (
    <>
      <header className="flex items-center justify-between h-16 px-4 bg-white dark:bg-gray-900 shadow">
        <a
          className="text-sky-900 dark:text-sky-400 font-bold text-lg"
          href="#"
        >
          Text Summarizer
        </a>
        <button
          className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10 rounded-full"
          type="button"
          id="radix-:r2:"
          aria-haspopup="menu"
          aria-expanded="true"
          data-state="open"
          aria-controls="radix-:r3:"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="w-5 h-5"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </header>
    </>
  );
};

export default Navbar;
