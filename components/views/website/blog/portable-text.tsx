/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */

import { PortableText, type PortableTextComponents, type PortableTextBlock } from 'next-sanity';
import urlBuilder from '@sanity/image-url';
import { getImageDimensions } from '@sanity/asset-utils';

const SampleImageComponent = ({ value, isInline }) => {
  const { width, height } = getImageDimensions(value);
  return (
    <img
      src={urlBuilder()
        .image(value)
        .width(isInline ? 100 : 800)
        .fit('max')
        .auto('format')
        .url()}
      alt={value.alt || ' '}
      loading="lazy"
      style={{
        // Display alongside text if image appears inside a block text span
        display: isInline ? 'inline-block' : 'block',

        // Avoid jumping around with aspect-ratio CSS property
        aspectRatio: width / height,
      }}
    />
  );
};

export default function CustomPortableText({ className, value }: { className?: string; value: PortableTextBlock[] }) {
  const components: PortableTextComponents = {
    block: {
      h1: ({ children }) => <h5 className="mb-2 text-xl font-semibold md:text-2xl">{children}</h5>,
      h2: ({ children }) => <h5 className="mb-2 text-lg font-semibold md:text-xl">{children}</h5>,
      h3: ({ children }) => <h5 className="mb-2 text-lg font-semibold">{children}</h5>,
      h4: ({ children }) => <h5 className="mb-2 font-semibold">{children}</h5>,
      h5: ({ children }) => <h5 className="mb-2 text-sm font-semibold">{children}</h5>,
      h6: ({ children }) => <h6 className="mb-1 text-xs font-semibold">{children}</h6>,
    },
    marks: {
      link: ({ children, value }) => {
        return (
          <a href={value?.href} rel="noreferrer noopener">
            {children}
          </a>
        );
      },
    },
    // types: {
    //   image: SampleImageComponent,
    // },
  };

  return (
    <div className={['prose', className].filter(Boolean).join(' ')}>
      <PortableText components={components} value={value} />
    </div>
  );
}
