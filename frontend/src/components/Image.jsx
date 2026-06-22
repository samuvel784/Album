import React from 'react';
import { motion } from 'framer-motion';
import SecureImage from './SecureImage';

export default function Image({
  src,
  alt = '',
  style = {},
  skeletonHeight = '200px',
  errorMessage = 'Failed to load image',
  ...props
}) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', ...style }}>
      <SecureImage
        src={src}
        alt={alt}
        style={{
          width: '100%',
          borderRadius: 'var(--r-md)',
        }}
      />
    </div>
  );
}

export function ImageSkeleton({ height = '200px', style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        width: '100%',
        height,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 'var(--r-md)',
        ...style,
      }}
      className="shimmer"
    />
  );
}
