import { type Product } from '../services/productService';

export interface ProductSpecs {
  sizes: string[];
  colors: string[];
  image: string;
}

export const getProductSpecs = (productOrName: Product | string, imageUrl?: string): ProductSpecs => {
  const isProductObj = typeof productOrName === 'object' && productOrName !== null;
  const name = isProductObj ? productOrName.name : productOrName;
  const lower = name.toLowerCase();

  let image = (isProductObj ? productOrName.imageUrl : imageUrl) || '';

  if (!image) {
    if (lower.includes('baby tee')) {
      image = 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('top mesh') || lower.includes('top')) {
      image = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('blazer')) {
      image = 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('bomber')) {
      image = 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('blusa') || lower.includes('satin')) {
      image = 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('camisa') || lower.includes('lino')) {
      image = 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('cargo') && lower.includes('falda')) {
      image = 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('cargo') || lower.includes('utility')) {
      image = 'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('jean') && lower.includes('acid')) {
      image = 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('jean') || lower.includes('wide')) {
      image = 'https://images.unsplash.com/photo-1582418702059-97ebdfb35d09?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('vestido') && lower.includes('floral')) {
      image = 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('vestido') || lower.includes('slip')) {
      image = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('tenis') || lower.includes('chunky')) {
      image = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('sandalia') || lower.includes('platform')) {
      image = 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('bolso') || lower.includes('baguette')) {
      image = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop';
    } else if (lower.includes('gorra')) {
      image = 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop';
    } else {
      image = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop';
    }
  }

  // Extraer tallas y colores reales si la entidad de producto contiene variants
  if (isProductObj && productOrName.variants && productOrName.variants.length > 0) {
    const realSizes = Array.from(new Set(productOrName.variants.map(v => v.size).filter(Boolean)));
    const realColors = Array.from(new Set(productOrName.variants.map(v => v.color).filter(Boolean)));

    return {
      sizes: realSizes.length > 0 ? realSizes : ['S', 'M', 'L'],
      colors: realColors.length > 0 ? realColors : ['Negro', 'Blanco'],
      image
    };
  }

  let sizes = ['S', 'M', 'L'];
  if (lower.includes('tenis') || lower.includes('sandalia') || lower.includes('zapato')) {
    sizes = ['38', '39', '40', '41'];
  } else if (lower.includes('bolso') || lower.includes('gorra')) {
    sizes = ['XS'];
  }

  let colors = ['Negro', 'Blanco', 'Beige'];
  if (lower.includes('floral') || lower.includes('sunset') || lower.includes('mesh')) {
    colors = ['Rojo', 'Negro', 'Blanco'];
  } else if (lower.includes('gorra')) {
    colors = ['Azul', 'Beige', 'Negro'];
  } else if (lower.includes('acid') || lower.includes('wide') || lower.includes('lino')) {
    colors = ['Azul', 'Gris', 'Beige'];
  } else if (lower.includes('varsity') || lower.includes('utility')) {
    colors = ['Negro', 'Verde', 'Gris'];
  }

  return { sizes, colors, image };
};
