/**
 * Performance Optimization and Monitoring
 * Lazy loading, caching, and performance monitoring
 */

class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupLazyLoading();
        this.setupImageOptimization();
        this.setupResourcePreloading();
        this.setupCaching();
        this.setupPerformanceMonitoring();
        this.setupCriticalCSS();
    }

    setupLazyLoading() {
        // Lazy load images
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });

        // Lazy load background images
        const bgObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    element.style.backgroundImage = `url(${element.dataset.bg})`;
                    element.classList.add('bg-loaded');
                    observer.unobserve(element);
                }
            });
        });

        const lazyBgs = document.querySelectorAll('[data-bg]');
        lazyBgs.forEach(bg => bgObserver.observe(bg));
    }

    setupImageOptimization() {
        // WebP support detection and fallback
        const supportsWebP = this.checkWebPSupport();
        
        if (supportsWebP) {
            document.documentElement.classList.add('webp');
        } else {
            document.documentElement.classList.add('no-webp');
        }

        // Responsive images
        this.setupResponsiveImages();
    }

    checkWebPSupport() {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    setupResponsiveImages() {
        const images = document.querySelectorAll('img[data-sizes]');
        
        images.forEach(img => {
            const sizes = JSON.parse(img.dataset.sizes);
            const srcset = this.generateSrcSet(img.dataset.src, sizes);
            img.srcset = srcset;
            img.sizes = sizes.map(size => `(max-width: ${size}px) ${size}px`).join(', ');
        });
    }

    generateSrcSet(baseSrc, sizes) {
        return sizes.map(size => {
            const webpSrc = baseSrc.replace(/\.(jpg|jpeg|png)$/, `_${size}.webp`);
            const fallbackSrc = baseSrc.replace(/\.(jpg|jpeg|png)$/, `_${size}.$1`);
            return `${webpSrc} ${size}w, ${fallbackSrc} ${size}w`;
        }).join(', ');
    }

    setupResourcePreloading() {
        // Preload critical resources
        const criticalResources = [
            { href: '../assets/css/styles.css', as: 'style' },
            { href: '../assets/js/main.js', as: 'script' },
            { href: '../assets/images/logo.svg', as: 'image' }
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource.href;
            link.as = resource.as;
            document.head.appendChild(link);
        });

        // Prefetch next page resources
        this.setupPrefetching();
    }

    setupPrefetching() {
        const links = document.querySelectorAll('a[href]');
        const prefetchedUrls = new Set();

        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                const href = link.getAttribute('href');
                if (href && !prefetchedUrls.has(href) && this.isInternalLink(href)) {
                    this.prefetchPage(href);
                    prefetchedUrls.add(href);
                }
            });
        });
    }

    isInternalLink(href) {
        return href.startsWith('/') || href.includes(window.location.hostname);
    }

    prefetchPage(url) {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }

    setupCaching() {
        // Service Worker registration for caching
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }

        // Local storage caching for API responses
        this.setupAPICaching();
    }

    setupAPICaching() {
        const cache = new Map();
        const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

        // Override fetch to add caching
        const originalFetch = window.fetch;
        window.fetch = async (url, options) => {
            const cacheKey = `${url}_${JSON.stringify(options)}`;
            const cached = cache.get(cacheKey);

            if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
                return new Response(JSON.stringify(cached.data));
            }

            const response = await originalFetch(url, options);
            const data = await response.json();

            cache.set(cacheKey, {
                data,
                timestamp: Date.now()
            });

            return new Response(JSON.stringify(data));
        };
    }

    setupPerformanceMonitoring() {
        // Core Web Vitals monitoring
        this.monitorCoreWebVitals();
        
        // Resource timing
        this.monitorResourceTiming();
        
        // User timing
        this.monitorUserTiming();
    }

    monitorCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.startTime);
            this.sendMetric('LCP', lastEntry.startTime);
        }).observe({ entryTypes: ['largest-contentful-paint'] });

        // First Input Delay (FID)
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            entries.forEach(entry => {
                console.log('FID:', entry.processingStart - entry.startTime);
                this.sendMetric('FID', entry.processingStart - entry.startTime);
            });
        }).observe({ entryTypes: ['first-input'] });

        // Cumulative Layout Shift (CLS)
        let clsValue = 0;
        new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            entries.forEach(entry => {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            });
            console.log('CLS:', clsValue);
            this.sendMetric('CLS', clsValue);
        }).observe({ entryTypes: ['layout-shift'] });
    }

    monitorResourceTiming() {
        window.addEventListener('load', () => {
            const resources = performance.getEntriesByType('resource');
            resources.forEach(resource => {
                if (resource.duration > 1000) { // Resources taking more than 1 second
                    console.warn('Slow resource:', resource.name, resource.duration);
                }
            });
        });
    }

    monitorUserTiming() {
        // Mark important milestones
        performance.mark('page-start');
        
        window.addEventListener('load', () => {
            performance.mark('page-loaded');
            performance.measure('page-load-time', 'page-start', 'page-loaded');
        });
    }

    sendMetric(name, value) {
        // Send metrics to analytics service
        if (typeof gtag !== 'undefined') {
            gtag('event', name, {
                event_category: 'Web Vitals',
                value: Math.round(value),
                non_interaction: true
            });
        }
    }

    setupCriticalCSS() {
        // Inline critical CSS
        const criticalCSS = `
            .header { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; }
            .hero { min-height: 100vh; display: flex; align-items: center; }
            .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        `;

        const style = document.createElement('style');
        style.textContent = criticalCSS;
        document.head.insertBefore(style, document.head.firstChild);
    }
}

/**
 * Memory Management
 */
class MemoryManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventCleanup();
        this.setupObserverCleanup();
        this.setupMemoryMonitoring();
    }

    setupEventCleanup() {
        // Clean up event listeners on page unload
        window.addEventListener('beforeunload', () => {
            this.cleanupEventListeners();
        });
    }

    cleanupEventListeners() {
        // Remove all event listeners to prevent memory leaks
        const elements = document.querySelectorAll('*');
        elements.forEach(element => {
            const newElement = element.cloneNode(true);
            element.parentNode.replaceChild(newElement, element);
        });
    }

    setupObserverCleanup() {
        // Store observers for cleanup
        this.observers = new Set();
        
        // Override IntersectionObserver to track instances
        const OriginalIntersectionObserver = window.IntersectionObserver;
        window.IntersectionObserver = class extends OriginalIntersectionObserver {
            constructor(...args) {
                super(...args);
                this.observers.add(this);
            }
            
            disconnect() {
                super.disconnect();
                this.observers.delete(this);
            }
        };
    }

    setupMemoryMonitoring() {
        if ('memory' in performance) {
            setInterval(() => {
                const memory = performance.memory;
                console.log('Memory usage:', {
                    used: Math.round(memory.usedJSHeapSize / 1048576) + ' MB',
                    total: Math.round(memory.totalJSHeapSize / 1048576) + ' MB',
                    limit: Math.round(memory.jsHeapSizeLimit / 1048576) + ' MB'
                });
            }, 30000); // Check every 30 seconds
        }
    }
}

/**
 * Network Optimization
 */
class NetworkOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupConnectionOptimization();
        this.setupOfflineSupport();
        this.setupRetryLogic();
    }

    setupConnectionOptimization() {
        // Adapt to connection speed
        if ('connection' in navigator) {
            const connection = navigator.connection;
            
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                // Disable animations and reduce image quality
                document.documentElement.classList.add('slow-connection');
            }
            
            if (connection.saveData) {
                // Reduce data usage
                document.documentElement.classList.add('save-data');
            }
        }
    }

    setupOfflineSupport() {
        // Show offline indicator
        window.addEventListener('online', () => {
            document.body.classList.remove('offline');
            this.showNotification('Connection restored', 'success');
        });

        window.addEventListener('offline', () => {
            document.body.classList.add('offline');
            this.showNotification('You are offline', 'warning');
        });
    }

    setupRetryLogic() {
        // Retry failed requests
        const originalFetch = window.fetch;
        window.fetch = async (url, options = {}) => {
            const maxRetries = 3;
            let retries = 0;

            while (retries < maxRetries) {
                try {
                    const response = await originalFetch(url, options);
                    if (response.ok) {
                        return response;
                    }
                    throw new Error(`HTTP ${response.status}`);
                } catch (error) {
                    retries++;
                    if (retries === maxRetries) {
                        throw error;
                    }
                    await this.delay(Math.pow(2, retries) * 1000); // Exponential backoff
                }
            }
        };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', () => {
    new PerformanceOptimizer();
    new MemoryManager();
    new NetworkOptimizer();
});

// Export for potential use in other modules
window.PerformanceOptimizer = PerformanceOptimizer;
window.MemoryManager = MemoryManager;
window.NetworkOptimizer = NetworkOptimizer;
