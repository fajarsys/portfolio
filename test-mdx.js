import { getProjectBySlug } from './lib/mdx.js';

async function test() {
  try {
    const { content } = getProjectBySlug('k3s-cluster');
    console.log('Content length:', content.length);
    // Try to parse it with next-mdx-remote
    const { MDXRemote } = await import('next-mdx-remote/rsc');
    // We can't actually render it without React, but we can check if the content is valid by trying to compile it?
    // Alternatively, we can use the MDX parser directly.
    // For now, let's just log the first 500 chars.
    console.log('First 500 chars:', content.slice(0, 500));
    console.log('Last 500 chars:', content.slice(-500));
    // Check for any < followed by a number
    const lines = content.split('\n');
    lines.forEach((line, i) => {
      if (line.includes('<')) {
        console.log(`Line ${i+1}: ${line}`);
      }
    });
  } catch (e) {
    console.error(e);
  }
}

test();
