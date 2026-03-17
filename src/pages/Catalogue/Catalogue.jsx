import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SlidersHorizontal, X, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import productsService from '../../services/productsService';
import { categories } from '../../data/categoriesData';
import Footer from '../../components/Footer/Footer';
import Sidebar from '../../components/Sidebar/Sidebar';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Catalogue.scss';

const ITEMS_PER_PAGE = 24;

const Catalogue = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // ── State ──────────────────────────────────────────────
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [selectedSubCategory, setSelectedSubCategory] = useState(searchParams.get('sub') || '');
    const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'name-asc');
    const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);
    const [expandedCategories, setExpandedCategories] = useState({});
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 500000]);

    // API Data State
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);
    const [loading, setLoading] = useState(true);

    // Sync URL params
    useEffect(() => {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (selectedCategory) params.category = selectedCategory;
        if (selectedSubCategory) params.sub = selectedSubCategory;
        if (sortBy !== 'name-asc') params.sort = sortBy;
        if (currentPage > 1) params.page = currentPage;
        setSearchParams(params, { replace: true });
    }, [searchQuery, selectedCategory, selectedSubCategory, sortBy, currentPage, setSearchParams]);

    // ── Data Fetching ────────────────────────────────
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // Determine the category parameter to send
                let categoryFilter = '';
                if (selectedSubCategory) {
                    categoryFilter = selectedSubCategory;
                } else if (selectedCategory) {
                    // The backend could handle parent categories, but for now send the parent slug
                    categoryFilter = selectedCategory;
                }

                // Parse sort string
                let sortParam = '';
                let orderParam = '';
                if (sortBy) {
                    const parts = sortBy.split('-');
                    if (parts.length === 2) {
                        sortParam = parts[0] === 'name' ? 'model' : parts[0]; // Map 'name' to 'model' if necessary, adjust as per backend
                        orderParam = parts[1];
                    }
                }

                const filters = {
                    search: searchQuery || undefined,
                    category: categoryFilter || undefined,
                    minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
                    maxPrice: priceRange[1] < 500000 ? priceRange[1] : undefined,
                    sort: sortParam || undefined,
                    order: orderParam || undefined,
                };

                const response = await productsService.getAllProducts(currentPage, ITEMS_PER_PAGE, filters);

                setProducts(response.products || []);
                setTotalPages(response.pagination?.totalPages || 1);
                setTotalProducts(response.pagination?.totalItems || 0);

            } catch (error) {
                console.error("Failed to fetch catalogue products:", error);
                // Fallback for empty state on error
                setProducts([]);
                setTotalProducts(0);
                setTotalPages(1);
            } finally {
                setLoading(false);
            }
        };

        // Added a slight debounce behavior for typing search manually could be added here, 
        // but for now fetch immediately on deps change
        const timeoutId = setTimeout(() => {
            fetchProducts();
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [searchQuery, selectedCategory, selectedSubCategory, sortBy, priceRange, currentPage]);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory, selectedSubCategory, sortBy, priceRange]);

    // ── Handlers ───────────────────────────────────────────
    const toggleCategory = (slug) => {
        setExpandedCategories(prev => ({ ...prev, [slug]: !prev[slug] }));
    };

    const handleCategorySelect = (catSlug) => {
        if (selectedCategory === catSlug) {
            setSelectedCategory('');
            setSelectedSubCategory('');
        } else {
            setSelectedCategory(catSlug);
            setSelectedSubCategory('');
            setExpandedCategories(prev => ({ ...prev, [catSlug]: true }));
        }
    };

    const handleSubCategorySelect = (subSlug, parentSlug) => {
        if (selectedSubCategory === subSlug) {
            setSelectedSubCategory('');
        } else {
            setSelectedCategory(parentSlug);
            setSelectedSubCategory(subSlug);
        }
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('');
        setSelectedSubCategory('');
        setSortBy('name-asc');
        setPriceRange([0, 500000]);
    };

    const hasActiveFilters = searchQuery || selectedCategory || selectedSubCategory || sortBy !== 'name-asc';

    // ── Pagination Controls ────────────────────────────────
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;
        let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let end = Math.min(totalPages, start + maxVisible - 1);
        if (end - start < maxVisible - 1) {
            start = Math.max(1, end - maxVisible + 1);
        }
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    // ── Active Category Name ───────────────────────────────
    const activeCategoryName = useMemo(() => {
        if (selectedSubCategory) {
            for (const cat of categories) {
                const sub = cat.subcategories.find(s => s.slug === selectedSubCategory);
                if (sub) return sub.name;
            }
        }
        if (selectedCategory) {
            const cat = categories.find(c => c.slug === selectedCategory);
            if (cat) return cat.name;
        }
        return null;
    }, [selectedCategory, selectedSubCategory]);

    return (
        <div className="catalogue-page">
            <Helmet>
                <title>{activeCategoryName ? `${activeCategoryName} — Catalogue NEWOTEG` : 'Catalogue — Équipements & Composants | NEWOTEG SARL'}</title>
                <meta name="description" content={activeCategoryName ? `Découvrez nos produits ${activeCategoryName} chez NEWOTEG SARL. Prix compétitifs, qualité industrielle, livraison au Cameroun.` : 'Parcourez notre catalogue complet d\'équipements électroniques et composants industriels. Plus de 10 000 références disponibles chez NEWOTEG SARL.'} />
            </Helmet>
            {/* ── Page Header ───────────────────────────────── */}
            <div className="catalogue-page__header">
                <div className="container">
                    <div className="catalogue-page__breadcrumb">
                        <Link to="/">Accueil</Link>
                        <span>/</span>
                        <span className="catalogue-page__breadcrumb-active">Catalogue</span>
                        {activeCategoryName && (
                            <>
                                <span>/</span>
                                <span className="catalogue-page__breadcrumb-active">{activeCategoryName}</span>
                            </>
                        )}
                    </div>
                    <div className="catalogue-page__title-row">
                        <div>
                            <h1 className="catalogue-page__title">
                                {activeCategoryName || 'Catalogue'}
                            </h1>
                            <p className="catalogue-page__count">
                                {totalProducts.toLocaleString('fr-FR')} produit{totalProducts > 1 ? 's' : ''} trouvé{totalProducts > 1 ? 's' : ''}
                            </p>
                        </div>
                        <button
                            className="catalogue-page__filter-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <SlidersHorizontal size={18} />
                            Filtres
                        </button>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="catalogue-page__layout">
                    {/* ── Sidebar Component ───────────────────────────────── */}
                    <Sidebar
                        sidebarOpen={sidebarOpen}
                        setSidebarOpen={setSidebarOpen}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        categories={categories}
                        selectedCategory={selectedCategory}
                        handleCategorySelect={handleCategorySelect}
                        selectedSubCategory={selectedSubCategory}
                        handleSubCategorySelect={handleSubCategorySelect}
                        expandedCategories={expandedCategories}
                        toggleCategory={toggleCategory}
                        clearFilters={clearFilters}
                        hasActiveFilters={hasActiveFilters}
                    />

                    {/* ── Main Content ──────────────────────────── */}
                    <main className="catalogue-main">
                        {/* Sort Bar */}
                        <div className="catalogue-main__toolbar">
                            {/* Active Filter Chips */}
                            <div className="catalogue-main__chips">
                                {searchQuery && (
                                    <span className="catalogue-chip">
                                        Recherche: « {searchQuery} »
                                        <button onClick={() => setSearchQuery('')}><X size={12} /></button>
                                    </span>
                                )}
                                {activeCategoryName && (
                                    <span className="catalogue-chip">
                                        {activeCategoryName}
                                        <button onClick={() => { setSelectedCategory(''); setSelectedSubCategory(''); }}><X size={12} /></button>
                                    </span>
                                )}
                            </div>
                            <div className="catalogue-main__sort">
                                <label>Trier par:</label>
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                    <option value="name-asc">Nom A → Z</option>
                                    <option value="name-desc">Nom Z → A</option>
                                    <option value="price-asc">Prix ↑ croissant</option>
                                    <option value="price-desc">Prix ↓ décroissant</option>
                                </select>
                            </div>
                        </div>

                        {/* Loading / Error / Product Grid States */}
                        {loading ? (
                            <div className="catalogue-empty" style={{ marginTop: '4rem' }}>
                                <h3>Chargement du catalogue...</h3>
                            </div>
                        ) : products.length > 0 ? (
                            <div className="catalogue-grid">
                                {products.map((product) => (
                                    <ProductCard key={product.code} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="catalogue-empty">
                                <Search size={48} strokeWidth={1} />
                                <h3>Aucun produit trouvé</h3>
                                <p>Essayez de modifier vos filtres ou votre recherche</p>
                                <button onClick={clearFilters} className="catalogue-empty__btn">
                                    Effacer les filtres
                                </button>
                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="catalogue-pagination">
                                <button
                                    className="catalogue-pagination__btn"
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                >
                                    <ChevronLeft size={16} />
                                    Précédent
                                </button>

                                <div className="catalogue-pagination__pages">
                                    {getPageNumbers()[0] > 1 && (
                                        <>
                                            <button
                                                className="catalogue-pagination__page"
                                                onClick={() => setCurrentPage(1)}
                                            >1</button>
                                            {getPageNumbers()[0] > 2 && <span className="catalogue-pagination__ellipsis">...</span>}
                                        </>
                                    )}
                                    {getPageNumbers().map(page => (
                                        <button
                                            key={page}
                                            className={`catalogue-pagination__page ${currentPage === page ? 'catalogue-pagination__page--active' : ''}`}
                                            onClick={() => setCurrentPage(page)}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                    {getPageNumbers().at(-1) < totalPages && (
                                        <>
                                            {getPageNumbers().at(-1) < totalPages - 1 && <span className="catalogue-pagination__ellipsis">...</span>}
                                            <button
                                                className="catalogue-pagination__page"
                                                onClick={() => setCurrentPage(totalPages)}
                                            >{totalPages}</button>
                                        </>
                                    )}
                                </div>

                                <button
                                    className="catalogue-pagination__btn"
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                >
                                    Suivant
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Catalogue;
