export const normalizeProduct = (product) => {
  return {
    id: product._id || product.id || product.code,
    code: product.code || '',
    model: product.model || product.name || '',
    marque: product.marque || null,
    familleId: product.familleId || '',
    categoryName: product.categoryName || '',
    categorySlug: product.categorySlug || '',
    parentCategory: product.parentCategory || '',
    retailPrice: product.retailPrice || product.price || 0,
    wholesalePrice: product.wholesalePrice || product.price || 0,
    image: product.image || '/images/placeholder.png',
    description: product.description || '',
    ...product
  };
};

export const normalizeCategory = (category, products = []) => {
  if (typeof category === 'string') {
    return {
      id: category,
      name: category,
      slug: category.toLowerCase().replace(/\s+/g, '-'),
      count: products.filter(p => p.categoryName === category || p.parentCategory === category).length
    };
  }
  return {
    id: category._id || category.id || category.slug,
    name: category.name || category.categoryName || '',
    slug: category.slug || category.categorySlug || '',
    count: products.filter(p => p.categorySlug === (category.slug || category.categorySlug)).length,
    ...category
  };
};
