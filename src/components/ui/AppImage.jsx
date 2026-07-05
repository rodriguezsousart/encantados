import { useState } from 'react';
import ImagePlaceholder from './ImagePlaceholder';

/**
 * Exibe imagem real de /public/images ou ImagePlaceholder se o arquivo ainda não existir.
 */
const AppImage = ({
  src,
  alt = '',
  label,
  className = '',
  imgClassName = '',
  placeholderClassName = '',
  aspectRatio,
}) => {
  const [erro, setErro] = useState(false);

  if (!src || erro) {
    return (
      <ImagePlaceholder
        label={label || alt || 'Imagem em breve'}
        className={placeholderClassName || className}
        aspectRatio={aspectRatio}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={imgClassName || className}
      onError={() => setErro(true)}
      loading="lazy"
      decoding="async"
    />
  );
};

export default AppImage;
