import { ScrollArea } from "@/components/ui/scroll-area";
import { bookContent as paperContent } from "@shared/book-content";

// Create a table of contents based on the Frankenstein content structure
const createTableOfContents = () => {
  const tableOfContents: Array<{ id: string; title: string; level: number }> = [
    {
      id: "letter-1",
      title: "Letter 1",
      level: 0
    },
    {
      id: "letter-2",
      title: "Letter 2",
      level: 0
    },
    {
      id: "letter-3",
      title: "Letter 3",
      level: 0
    },
    {
      id: "letter-4",
      title: "Letter 4",
      level: 0
    },
    {
      id: "chapter-5",
      title: "Chapter 5",
      level: 0
    },
    {
      id: "chapter-6",
      title: "Chapter 6",
      level: 0
    },
    {
      id: "chapter-7",
      title: "Chapter 7",
      level: 0
    },
    {
      id: "chapter-8",
      title: "Chapter 8",
      level: 0
    },
    {
      id: "chapter-9",
      title: "Chapter 9",
      level: 0
    },
    {
      id: "chapter-10",
      title: "Chapter 10",
      level: 0
    },
    {
      id: "chapter-11",
      title: "Chapter 11",
      level: 0
    },
    {
      id: "chapter-12",
      title: "Chapter 12",
      level: 0
    },
    {
      id: "chapter-13",
      title: "Chapter 13",
      level: 0
    },
    {
      id: "chapter-14",
      title: "Chapter 14",
      level: 0
    },
    {
      id: "chapter-15",
      title: "Chapter 15",
      level: 0
    },
    {
      id: "chapter-16",
      title: "Chapter 16",
      level: 0
    },
    {
      id: "chapter-17",
      title: "Chapter 17",
      level: 0
    },
    {
      id: "chapter-18",
      title: "Chapter 18",
      level: 0
    },
    {
      id: "chapter-19",
      title: "Chapter 19",
      level: 0
    },
    {
      id: "chapter-20",
      title: "Chapter 20",
      level: 0
    },
    {
      id: "chapter-21",
      title: "Chapter 21",
      level: 0
    },
    {
      id: "chapter-22",
      title: "Chapter 22",
      level: 0
    },
    {
      id: "chapter-23",
      title: "Chapter 23",
      level: 0
    },
    {
      id: "chapter-24",
      title: "Chapter 24",
      level: 0
    }
  ];
  
  return tableOfContents;
};

const tableOfContents = createTableOfContents();



export default function NavigationSidebar() {
  const handleNavClick = (id: string) => {
    console.log(`Clicking navigation item: ${id}`);
    
    // First try to find exact ID match
    let element = document.getElementById(id);
    console.log(`Found element by ID: ${!!element}`);
    
    // If not found, search for elements with data-section-id attribute
    if (!element) {
      element = document.querySelector(`[data-section-id="${id}"]`) as HTMLElement;
      console.log(`Found element by data-section-id: ${!!element}`);
    }
    
    // If still not found, search for the actual Letter or Chapter content in the document
    if (!element) {
      const contentArea = document.querySelector('[data-document-content]');
      if (contentArea) {
        const allElements = contentArea.querySelectorAll('h1, h2, h3, h4, h5, h6, p, div');
        
        // For letters and chapters, look for the actual heading text
        const searchText = id.includes('letter-') ? `Letter ${id.split('-')[1]}` : `Chapter ${id.split('-')[1]}`;
        console.log(`Searching for heading text: ${searchText}`);
        
        for (let i = 0; i < allElements.length; i++) {
          const el = allElements[i];
          const textContent = (el.textContent || '').trim();
          
          // Look for exact heading match
          if (textContent === searchText) {
            element = el as HTMLElement;
            console.log(`Found element by heading search: ${el.tagName}#${el.id || 'no-id'}`);
            break;
          }
        }
        
        // If we still can't find it, try searching in the content following the heading
        if (!element) {
          const section = paperContent.sections.find((s: any) => s.id === id);
          if (section) {
            // Look for content that appears after the heading
            const contentLines = section.content.split('\n').filter(line => line.trim());
            for (let line of contentLines.slice(1, 3)) { // Try first few non-empty lines after heading
              if (line.trim().length > 20) {
                const searchSnippet = line.trim().substring(0, 50);
                console.log(`Searching for content snippet: ${searchSnippet}`);
                
                for (let i = 0; i < allElements.length; i++) {
                  const el = allElements[i];
                  const textContent = el.textContent || '';
                  
                  if (textContent.includes(searchSnippet) && textContent.length > 50) {
                    element = el as HTMLElement;
                    console.log(`Found element by content snippet: ${el.tagName}`);
                    break;
                  }
                }
                if (element) break;
              }
            }
          }
        }
      }
    }
    
    if (element) {
      console.log(`Scrolling to element: ${element.tagName}#${element.id || 'no-id'}`);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Add a temporary highlight to show the user where they landed
      element.style.backgroundColor = '#fef3c7';
      setTimeout(() => {
        element.style.backgroundColor = '';
      }, 2000);
    } else {
      console.log(`No element found for navigation ID: ${id}`);
    }
  };

  return (
    <aside className="w-48 bg-card shadow-sm border-r border-border sticky top-16 h-[calc(100vh-160px)]">
      <div className="p-3 h-full flex flex-col">
        <h3 className="font-inter font-semibold text-sm text-foreground mb-3 flex-shrink-0">
          Table of Contents
        </h3>
        <ScrollArea className="flex-1 h-full">
          <div className="pr-2">
            <nav className="space-y-1">
              {tableOfContents.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => handleNavClick(entry.id)}
                  className={`block w-full text-left px-2 py-1.5 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded transition-colors font-normal ${
                    entry.level === 0 ? 'text-slate-800 dark:text-slate-200' : 
                    entry.level === 1 ? 'pl-4 text-slate-700 dark:text-slate-300' : 
                    'pl-6 text-slate-700 dark:text-slate-300'
                  }`}
                  title={entry.title}
                >
                  <span className="block text-xs leading-tight whitespace-normal">
                    {entry.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
