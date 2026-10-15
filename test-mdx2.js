import React from 'react';
import { renderToString } from 'react-dom/server';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getProjectBySlug } from './lib/mdx';

async function test() {
  try {
    const { content } = getProjectBySlug('k3s-cluster');
    console.log('MDX content length:', content.length);
    // We'll log the first 200 chars to see if there's anything odd
    console.log('First 200 chars:', JSON.stringify(content.substring(0, 200)));

    // Define the same mdxComponents as in the page
    const mdxComponents = {
      img: (props) => {
        const { src, ...rest } = props;
        let imageSrc = '';
        if (typeof src === 'string') {
          imageSrc = src;
        } else if (src instanceof Blob) {
          imageSrc = URL.createObjectURL(src);
        }
        delete rest.loading;
        // We'll just return a simple img for testing
        return <img src={imageSrc} alt={props.alt || ''} {...rest} />;
      },
    };

    // Try to render
    const element = <MDXRemote source={content} components={mdxComponents} />;
    const html = renderToString(element);
    console.log('Render successful, HTML length:', html.length);
    console.log('First 500 chars of HTML:', html.substring(0, 500));
  } catch (e) {
    console.error('Error during render:', e);
    console.error(e.stack);
  }
}

test();
