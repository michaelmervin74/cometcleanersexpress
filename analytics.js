/**
 * Advanced Analytics and User Tracking
 * Modern analytics implementation with privacy-first approach
 */

class AnalyticsManager {
    constructor() {
        this.config = {
            trackingId: 'GA_MEASUREMENT_ID', // Replace with actual GA4 ID
            debug: false,
            anonymizeIp: true,
            respectDoNotTrack: true
        };
        this.init();
    }

    init() {
        this.setupGoogleAnalytics();
        this.setupCustomEvents();
        this.setupUserJourneyTracking();
        this.setupConversionTracking();
        this.setupHeatmapTracking();
        this.setupA11yTracking();
    }

    setupGoogleAnalytics() {
        // Check if user has opted out
        if (this.hasOptedOut()) {
            return;
        }

        // Check Do Not Track
        if (this.config.respectDoNotTrack && navigator.doNotTrack === '1') {
            return;
        }

        // Load Google Analytics 4
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${this.config.trackingId}`;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        
        gtag('js', new Date());
        gtag('config', this.config.trackingId, {
            anonymize_ip: this.config.anonymizeIp,
            cookie_flags: 'SameSite=None;Secure'
        });
    }

    hasOptedOut() {
        return localStorage.getItem('analytics_opt_out') === 'true';
    }

    setupCustomEvents() {
        // Track form submissions
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.tagName === 'FORM') {
                this.trackEvent('form_submit', {
                    form_id: form.id || 'unnamed_form',
                    form_class: form.className,
                    page: window.location.pathname
                });
            }
        });

        // Track button clicks
        document.addEventListener('click', (e) => {
            const button = e.target.closest('button, .btn, a[role="button"]');
            if (button) {
                this.trackEvent('button_click', {
                    button_text: button.textContent.trim(),
                    button_id: button.id,
                    button_class: button.className,
                    page: window.location.pathname
                });
            }
        });

        // Track external links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (link && this.isExternalLink(link.href)) {
                this.trackEvent('external_link_click', {
                    link_url: link.href,
                    link_text: link.textContent.trim(),
                    page: window.location.pathname
                });
            }
        });

        // Track file downloads
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (link && this.isDownloadLink(link.href)) {
                this.trackEvent('file_download', {
                    file_url: link.href,
                    file_name: this.getFileName(link.href),
                    page: window.location.pathname
                });
            }
        });
    }

    setupUserJourneyTracking() {
        // Track page views
        this.trackPageView();

        // Track scroll depth
        this.trackScrollDepth();

        // Track time on page
        this.trackTimeOnPage();

        // Track user engagement
        this.trackUserEngagement();
    }

    trackPageView() {
        this.trackEvent('page_view', {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname,
            referrer: document.referrer
        });
    }

    trackScrollDepth() {
        const milestones = [25, 50, 75, 90, 100];
        const tracked = new Set();

        const trackScroll = () => {
            const scrollPercent = Math.round(
                (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
            );

            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !tracked.has(milestone)) {
                    tracked.add(milestone);
                    this.trackEvent('scroll_depth', {
                        scroll_percent: milestone,
                        page: window.location.pathname
                    });
                }
            });
        };

        window.addEventListener('scroll', this.throttle(trackScroll, 1000));
    }

    trackTimeOnPage() {
        const startTime = Date.now();
        
        window.addEventListener('beforeunload', () => {
            const timeOnPage = Math.round((Date.now() - startTime) / 1000);
            this.trackEvent('time_on_page', {
                time_seconds: timeOnPage,
                page: window.location.pathname
            });
        });
    }

    trackUserEngagement() {
        let engagementScore = 0;
        const engagementEvents = new Set();

        // Track mouse movements
        document.addEventListener('mousemove', () => {
            if (!engagementEvents.has('mouse_move')) {
                engagementEvents.add('mouse_move');
                engagementScore += 1;
            }
        });

        // Track keyboard interactions
        document.addEventListener('keydown', () => {
            if (!engagementEvents.has('keyboard')) {
                engagementEvents.add('keyboard');
                engagementScore += 2;
            }
        });

        // Track clicks
        document.addEventListener('click', () => {
            if (!engagementEvents.has('click')) {
                engagementEvents.add('click');
                engagementScore += 3;
            }
        });

        // Track form interactions
        document.addEventListener('focus', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                if (!engagementEvents.has('form_interaction')) {
                    engagementEvents.add('form_interaction');
                    engagementScore += 5;
                }
            }
        });

        // Send engagement score on page unload
        window.addEventListener('beforeunload', () => {
            this.trackEvent('user_engagement', {
                engagement_score: engagementScore,
                page: window.location.pathname
            });
        });
    }

    setupConversionTracking() {
        // Track successful form submissions
        document.addEventListener('form_success', (e) => {
            this.trackEvent('conversion', {
                conversion_type: 'form_submission',
                form_id: e.detail.formId,
                page: window.location.pathname
            });
        });

        // Track newsletter signups
        document.addEventListener('newsletter_signup', (e) => {
            this.trackEvent('conversion', {
                conversion_type: 'newsletter_signup',
                page: window.location.pathname
            });
        });

        // Track contact form submissions
        document.addEventListener('contact_form_submit', (e) => {
            this.trackEvent('conversion', {
                conversion_type: 'contact_form',
                page: window.location.pathname
            });
        });
    }

    setupHeatmapTracking() {
        // Simple heatmap tracking (for more advanced heatmaps, use services like Hotjar)
        const heatmapData = [];

        document.addEventListener('click', (e) => {
            const rect = e.target.getBoundingClientRect();
            heatmapData.push({
                x: Math.round(rect.left + rect.width / 2),
                y: Math.round(rect.top + rect.height / 2),
                timestamp: Date.now(),
                element: e.target.tagName,
                page: window.location.pathname
            });
        });

        // Send heatmap data periodically
        setInterval(() => {
            if (heatmapData.length > 0) {
                this.trackEvent('heatmap_data', {
                    clicks: heatmapData.splice(0, 50), // Send in batches
                    page: window.location.pathname
                });
            }
        }, 30000); // Every 30 seconds
    }

    setupA11yTracking() {
        // Track accessibility interactions
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                this.trackEvent('accessibility', {
                    interaction: 'keyboard_navigation',
                    page: window.location.pathname
                });
            }
        });

        // Track screen reader usage (if detected)
        if (window.speechSynthesis) {
            this.trackEvent('accessibility', {
                feature: 'screen_reader_detected',
                page: window.location.pathname
            });
        }

        // Track high contrast mode
        if (window.matchMedia('(prefers-contrast: high)').matches) {
            this.trackEvent('accessibility', {
                feature: 'high_contrast_mode',
                page: window.location.pathname
            });
        }

        // Track reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.trackEvent('accessibility', {
                feature: 'reduced_motion',
                page: window.location.pathname
            });
        }
    }

    // Utility methods
    trackEvent(eventName, parameters = {}) {
        if (this.config.debug) {
            console.log('Analytics Event:', eventName, parameters);
        }

        if (window.gtag) {
            gtag('event', eventName, parameters);
        }
    }

    isExternalLink(url) {
        try {
            const link = new URL(url, window.location.href);
            return link.hostname !== window.location.hostname;
        } catch {
            return false;
        }
    }

    isDownloadLink(url) {
        const downloadExtensions = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.zip', '.rar'];
        return downloadExtensions.some(ext => url.toLowerCase().includes(ext));
    }

    getFileName(url) {
        return url.split('/').pop().split('?')[0];
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

/**
 * Privacy Manager
 */
class PrivacyManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupCookieConsent();
        this.setupPrivacyControls();
        this.setupDataRetention();
    }

    setupCookieConsent() {
        // Check if consent has been given
        const consent = localStorage.getItem('cookie_consent');
        
        if (!consent) {
            this.showCookieBanner();
        }
    }

    showCookieBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-content">
                <h3>Cookie Preferences</h3>
                <p>We use cookies to improve your experience and analyze site usage. You can customize your preferences below.</p>
                <div class="cookie-options">
                    <label>
                        <input type="checkbox" id="analytics-cookies" checked>
                        Analytics cookies (help us understand how you use our site)
                    </label>
                    <label>
                        <input type="checkbox" id="marketing-cookies">
                        Marketing cookies (for personalized content)
                    </label>
                </div>
                <div class="cookie-actions">
                    <button id="accept-all" class="btn btn-primary">Accept All</button>
                    <button id="accept-selected" class="btn btn-outline">Accept Selected</button>
                    <button id="reject-all" class="btn btn-outline">Reject All</button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        // Handle consent actions
        document.getElementById('accept-all').addEventListener('click', () => {
            this.setConsent({ analytics: true, marketing: true });
            banner.remove();
        });

        document.getElementById('accept-selected').addEventListener('click', () => {
            const analytics = document.getElementById('analytics-cookies').checked;
            const marketing = document.getElementById('marketing-cookies').checked;
            this.setConsent({ analytics, marketing });
            banner.remove();
        });

        document.getElementById('reject-all').addEventListener('click', () => {
            this.setConsent({ analytics: false, marketing: false });
            banner.remove();
        });
    }

    setConsent(consent) {
        localStorage.setItem('cookie_consent', JSON.stringify(consent));
        
        if (!consent.analytics) {
            localStorage.setItem('analytics_opt_out', 'true');
        }
    }

    setupPrivacyControls() {
        // Add privacy controls to footer
        const privacyControls = document.createElement('div');
        privacyControls.className = 'privacy-controls';
        privacyControls.innerHTML = `
            <button id="privacy-settings" class="privacy-btn">Privacy Settings</button>
            <button id="data-export" class="privacy-btn">Export My Data</button>
            <button id="data-delete" class="privacy-btn">Delete My Data</button>
        `;

        const footer = document.querySelector('.footer');
        if (footer) {
            footer.appendChild(privacyControls);
        }

        // Handle privacy actions
        document.getElementById('privacy-settings')?.addEventListener('click', () => {
            this.showCookieBanner();
        });

        document.getElementById('data-export')?.addEventListener('click', () => {
            this.exportUserData();
        });

        document.getElementById('data-delete')?.addEventListener('click', () => {
            this.deleteUserData();
        });
    }

    exportUserData() {
        const userData = {
            analytics_opt_out: localStorage.getItem('analytics_opt_out'),
            cookie_consent: localStorage.getItem('cookie_consent'),
            timestamp: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'user-data-export.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    deleteUserData() {
        if (confirm('Are you sure you want to delete all your data? This action cannot be undone.')) {
            localStorage.clear();
            sessionStorage.clear();
            alert('Your data has been deleted.');
        }
    }

    setupDataRetention() {
        // Automatically delete old data
        const dataRetentionDays = 365;
        const lastCleanup = localStorage.getItem('last_data_cleanup');
        const now = Date.now();

        if (!lastCleanup || (now - parseInt(lastCleanup)) > (dataRetentionDays * 24 * 60 * 60 * 1000)) {
            this.cleanupOldData();
            localStorage.setItem('last_data_cleanup', now.toString());
        }
    }

    cleanupOldData() {
        // Remove old analytics data
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith('analytics_') && key !== 'analytics_opt_out') {
                localStorage.removeItem(key);
            }
        });
    }
}

// Initialize analytics and privacy management
document.addEventListener('DOMContentLoaded', () => {
    new AnalyticsManager();
    new PrivacyManager();
});

// Export for potential use in other modules
window.AnalyticsManager = AnalyticsManager;
window.PrivacyManager = PrivacyManager;
