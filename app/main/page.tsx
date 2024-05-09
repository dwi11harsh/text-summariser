/**
 * v0 by Vercel.
 * @see https://v0.dev/t/VFpxBVLbvlC
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Component() {
  return (
    <>
      <header className="flex items-center justify-between h-16 px-4 bg-white dark:bg-gray-900 shadow">
        <Link
          className="text-sky-900 dark:text-sky-400 font-bold text-lg"
          href="#"
        >
          Text Summarizer
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="rounded-full" size="icon" variant="ghost">
              <UserIcon className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <LogOutIcon className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <div className="flex flex-col items-center justify-center h-screen gap-8">
        <div className="w-full max-w-2xl">
          <Label className="mb-2 block" htmlFor="text-input">
            Enter text to summarize
          </Label>
          <Textarea
            className="h-40 resize-none bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-md shadow-sm focus:border-sky-500 focus:ring-sky-500"
            id="text-input"
            placeholder="Type or paste your text here..."
          />
        </div>
        <div className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4 text-sky-900 dark:text-sky-400">
            Summarized Text
          </h2>
          <div className="prose dark:prose-invert">
            <p className="text-gray-800 dark:text-gray-200">
              This is where the summarized text will be displayed. The summary
              will be concise and well-formatted, making it easy to read and
              understand the key points of the original text.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function LogOutIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
