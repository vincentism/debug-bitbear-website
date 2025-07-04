import React from 'react';
import fs from 'fs/promises';
import path from 'path';
import { remark } from 'remark';
import html from 'remark-html';

/**
 * Defines the shape of the props for the HelpPage component,
 * including dynamic route parameters like language and slug.
 */
interface Props {
  params: {
    lang: string; // The language parameter from the URL (e.g., 'en', 'zh')
    slug: string; // The slug representing the markdown file name (e.g., 'about', 'faq')
  };
}

/**
 * Generates static paths for all possible combinations of languages and
 * markdown file slugs found in the 'bitbear-website/docs' directory.
 * This function is used by Next.js to pre-render pages at build time.
 */
export async function generateStaticParams() {
  // Construct the absolute path to the 'docs' directory
  const docsDirectory = path.join(process.cwd(), 'bitbear-website', 'docs');
  let files: string[] = [];

  try {
    // Attempt to read all file names within the 'docs' directory
    files = await fs.readdir(docsDirectory);
  } catch (error) {
    console.warn(`Warning: Could not read 'docs' directory at ${docsDirectory}. ` +
                 `Make sure your Markdown files are located there. Error:`, error);
    // If the directory does not exist or is inaccessible, return an empty array,
    // meaning no static paths will be generated for help pages.
    return [];
  }

  // Filter for files ending with '.md' and extract their base names as slugs
  const slugs = files
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      slug: file.replace(/\.md$/, ''), // Remove the .md extension to get the slug
    }));

  // Define the supported languages. In a real application, these might come
  // from a configuration file or an internationalization setup.
  const languages = ['en', 'zh']; // Example languages

  // Combine slugs with each language to create all possible static paths
  const params = [];
  for (const lang of languages) {
    for (const { slug } of slugs) {
      params.push({ lang, slug });
    }
  }

  return params;
}

/**
 * The main HelpPage component that renders Markdown content.
 * It fetches the content based on the 'slug' from the URL,
 * converts it to HTML, and displays it.
 */
export default async function HelpPage({ params }: Props) {
  const { lang, slug } = params;

  let markdownContent = '';
  // Construct the absolute path to the specific markdown file
  const filePath = path.join(process.cwd(), 'bitbear-website', 'docs', `${slug}.md`);

  try {
    // Read the content of the markdown file
    markdownContent = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    console.error(`Error reading markdown file for slug "${slug}" in lang "${lang}" from path "${filePath}":`, error);
    // If the file is not found or an error occurs during reading, display a message.
    // In a production environment, you might want to redirect to a 404 page.
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Content Not Found</h1>
        <p>The help content for &quot;{slug}&quot; could not be loaded.</p>
        <p>Please ensure the file <code>{`/bitbear-website/docs/${slug}.md`}</code> exists.</p>
      </div>
    );
  }

  // Use 'remark' to parse the markdown and 'remark-html' to convert it to HTML.
  const processedContent = await remark().use(html).process(markdownContent);
  const contentHtml = processedContent.toString(); // Get the HTML string

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Render the HTML content. Using dangerouslySetInnerHTML is required
          when injecting raw HTML into the DOM. Ensure the HTML source is trusted. */}
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </div>
  );
}
