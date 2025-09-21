/**
 * CometCleanersExpress.com - Coverage Map & Zip Code Lookup
 * Interactive coverage checking and Google Maps integration
 */

// Coverage data from content.json
const COVERAGE_AREAS = {
    primary: ["McKinney", "Prosper", "Celina", "Frisco", "Plano"],
    zip_codes: [
        "75069", "75070", "75071", // McKinney
        "75078", "75079", // Prosper  
        "75009", "75078", // Celina
        "75033", "75034", "75035", "75036", // Frisco
        "75023", "75024", "75025", "75026", "75074", "75075", "75082", "75086", "75093", "75094" // Plano
    ],
    coordinates: {
        "McKinney": { lat: 33.1972, lng: -96.6397 },
        "Prosper": { lat: 33.2362, lng: -96.8018 },
        "Celina": { lat: 33.3234, lng: -96.7864 },
        "Frisco": { lat: 33.1507, lng: -96.8236 },
        "Plano": { lat: 33.0198, lng: -96.6989 }
    }
};

let map;
let markers = [];
let infoWindows = [];
let mapInitialized = false;

/**
 * Initialize coverage functionality
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize ZIP lookup immediately
    initializeZipLookup();
    
    // Initialize map with a small delay to ensure DOM is fully ready
    setTimeout(initializeCoverageMap, 100);
    
    // Set a timeout to show fallback if Google Maps doesn't load within 5 seconds
    setTimeout(function() {
        if (!mapInitialized) {
            const mapElement = document.getElementById('coverage-map');
            if (mapElement && !mapElement.innerHTML.includes('Service Areas')) {
                console.warn('Google Maps loading timeout, showing fallback');
                showFallbackMap(mapElement);
            }
        }
    }, 5000);
});

/**
 * Initialize Google Maps with fallback
 */
function initializeCoverageMap() {
    const mapElement = document.getElementById('coverage-map');
    
    if (!mapElement) {
        console.warn('Map element not found');
        return;
    }
    
    // Check if Google Maps is available
    if (typeof google === 'undefined' || !google.maps) {
        console.warn('Google Maps not available, showing fallback map');
        showFallbackMap(mapElement);
        mapInitialized = true;
        return;
    }
    
    try {
        // Center map on McKinney, TX (central location)
        const center = { lat: 33.1972, lng: -96.6397 };
        
        map = new google.maps.Map(mapElement, {
            zoom: 10,
            center: center,
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            styles: [
                {
                    featureType: 'poi',
                    elementType: 'labels',
                    stylers: [{ visibility: 'off' }]
                }
            ]
        });
        
        // Add markers for each service area
        addServiceAreaMarkers();
        
        // Add coverage polygon
        addCoveragePolygon();
        
        // Mark as initialized
        mapInitialized = true;
        
    } catch (error) {
        console.error('Error initializing Google Maps:', error);
        showFallbackMap(mapElement);
        mapInitialized = true; // Mark as initialized even on error
    }
}

/**
 * Show fallback map when Google Maps is not available
 */
function showFallbackMap(mapElement) {
    mapElement.innerHTML = `
        <div style="
            width: 100%; 
            height: 400px; 
            background: linear-gradient(135deg, #f9f1de 0%, #e5e7eb 100%);
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border: 2px solid #d1d5db;
            position: relative;
            overflow: hidden;
        ">
            <div style="
                background: rgba(255, 255, 255, 0.9);
                padding: 30px;
                border-radius: 12px;
                text-align: center;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                max-width: 400px;
            ">
                <div style="
                    width: 60px;
                    height: 60px;
                    background: linear-gradient(135deg, #629cfd, #ffc100);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                ">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                </div>
                <h3 style="
                    margin: 0 0 15px 0; 
                    color: #629cfd; 
                    font-size: 20px; 
                    font-weight: 600;
                ">Service Areas</h3>
                <p style="
                    margin: 0 0 20px 0; 
                    color: #666; 
                    font-size: 14px; 
                    line-height: 1.5;
                ">We serve these areas with pickup & delivery:</p>
                <div style="
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 8px;
                    margin-bottom: 20px;
                ">
                    <div style="
                        background: #629cfd;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 12px;
                        font-weight: 500;
                    ">McKinney</div>
                    <div style="
                        background: #629cfd;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 12px;
                        font-weight: 500;
                    ">Prosper</div>
                    <div style="
                        background: #629cfd;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 12px;
                        font-weight: 500;
                    ">Celina</div>
                    <div style="
                        background: #629cfd;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 12px;
                        font-weight: 500;
                    ">Frisco</div>
                    <div style="
                        background: #629cfd;
                        color: white;
                        padding: 8px 12px;
                        border-radius: 6px;
                        font-size: 12px;
                        font-weight: 500;
                        grid-column: 1 / -1;
                        text-align: center;
                    ">Plano</div>
                </div>
                <button onclick="showAllZipCodes()" style="
                    background: #ffc100;
                    color: #000;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 6px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.2s ease;
                " onmouseover="this.style.background='#ffd700'" onmouseout="this.style.background='#ffc100'">
                    View All ZIP Codes
                </button>
            </div>
            
            <!-- Decorative elements -->
            <div style="
                position: absolute;
                top: 20px;
                left: 20px;
                width: 40px;
                height: 40px;
                background: rgba(98, 156, 253, 0.2);
                border-radius: 50%;
                animation: pulse 2s infinite;
            "></div>
            <div style="
                position: absolute;
                bottom: 30px;
                right: 30px;
                width: 60px;
                height: 60px;
                background: rgba(255, 193, 0, 0.2);
                border-radius: 50%;
                animation: pulse 2s infinite 1s;
            "></div>
        </div>
        <style>
            @keyframes pulse {
                0% { transform: scale(1); opacity: 0.7; }
                50% { transform: scale(1.1); opacity: 0.3; }
                100% { transform: scale(1); opacity: 0.7; }
            }
        </style>
    `;
}

/**
 * Add markers for service areas using AdvancedMarkerElement
 */
async function addServiceAreaMarkers() {
    // Check if AdvancedMarkerElement is available
    if (typeof google.maps.marker.AdvancedMarkerElement === 'undefined') {
        console.warn('AdvancedMarkerElement not available, falling back to traditional markers');
        addServiceAreaMarkersLegacy();
        return;
    }

    Object.entries(COVERAGE_AREAS.coordinates).forEach(async ([city, coords]) => {
        // Create custom marker content
        const markerContent = document.createElement('div');
        markerContent.innerHTML = `
            <div style="
                width: 40px; 
                height: 40px; 
                background: linear-gradient(135deg, #629cfd, #ffc100);
                border-radius: 50%; 
                display: flex; 
                align-items: center; 
                justify-content: center;
                box-shadow: 0 4px 12px rgba(98, 156, 253, 0.3);
                border: 3px solid #ffffff;
                cursor: pointer;
                transition: transform 0.2s ease;
            " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
            </div>
        `;
        
        // Create AdvancedMarkerElement
        const marker = new google.maps.marker.AdvancedMarkerElement({
            position: coords,
            map: map,
            title: `${city}, TX - Service Area`,
            content: markerContent
        });
        
        // Create InfoWindow
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 15px; max-width: 250px; font-family: 'Inter', sans-serif;">
                    <h3 style="margin: 0 0 10px 0; color: #629cfd; font-size: 18px; font-weight: 600;">${city}, TX</h3>
                    <p style="margin: 0 0 10px 0; color: #666; font-size: 14px; line-height: 1.4;">
                        We provide pickup & delivery service in ${city} and surrounding areas.
                    </p>
                    <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px;">
                        <span style="color: #ffc100; font-size: 16px;">✓</span>
                        <span style="color: #629cfd; font-size: 14px; font-weight: 600;">Service Available</span>
                    </div>
                    <div style="margin-top: 12px;">
                        <button onclick="checkCoverageForCity('${city}')" style="
                            background: #629cfd; 
                            color: white; 
                            border: none; 
                            padding: 8px 16px; 
                            border-radius: 6px; 
                            font-size: 12px; 
                            cursor: pointer;
                            font-weight: 500;
                        ">Check Coverage</button>
                    </div>
                </div>
            `
        });
        
        // Add click listener
        marker.addListener('click', () => {
            // Close other info windows
            infoWindows.forEach(iw => iw.close());
            infoWindow.open(map, marker);
        });
        
        markers.push(marker);
        infoWindows.push(infoWindow);
    });
}

/**
 * Fallback function for traditional markers if AdvancedMarkerElement is not available
 */
function addServiceAreaMarkersLegacy() {
    Object.entries(COVERAGE_AREAS.coordinates).forEach(([city, coords]) => {
        const marker = new google.maps.Marker({
            position: coords,
            map: map,
            title: `${city}, TX - Service Area`,
            icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="16" cy="16" r="12" fill="#629cfd" stroke="#ffffff" stroke-width="2"/>
                        <path d="M12 16l4 4 8-8" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
                    </svg>
                `),
                scaledSize: new google.maps.Size(32, 32),
                anchor: new google.maps.Point(16, 16)
            }
        });
        
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px; max-width: 200px;">
                    <h3 style="margin: 0 0 8px 0; color: #629cfd; font-size: 16px;">${city}, TX</h3>
                    <p style="margin: 0; color: #666; font-size: 14px;">
                        We provide pickup & delivery service in ${city} and surrounding areas.
                    </p>
                    <p style="margin: 8px 0 0 0; color: #629cfd; font-size: 12px; font-weight: bold;">
                        ✓ Service Available
                    </p>
                </div>
            `
        });
        
        marker.addListener('click', function() {
            infoWindow.open(map, marker);
        });
        
        markers.push(marker);
        infoWindows.push(infoWindow);
    });
}

/**
 * Add coverage polygon
 */
function addCoveragePolygon() {
    // Define a rough polygon around the service areas
    const coveragePolygon = new google.maps.Polygon({
        paths: [
            { lat: 33.25, lng: -96.9 },  // North West
            { lat: 33.35, lng: -96.6 },  // North East
            { lat: 33.0, lng: -96.5 },   // South East
            { lat: 33.1, lng: -96.8 }    // South West
        ],
        strokeColor: '#629cfd',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#629cfd',
        fillOpacity: 0.1
    });
    
    coveragePolygon.setMap(map);
}

/**
 * Initialize ZIP code lookup functionality
 */
function initializeZipLookup() {
    const zipInput = document.getElementById('zip-search');
    const checkButton = document.querySelector('.coverage-search button');
    
    if (zipInput) {
        // Auto-format ZIP code input
        zipInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
            if (value.length > 5) {
                value = value.substring(0, 5);
            }
            e.target.value = value;
        });
        
        // Handle Enter key
        zipInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                checkCoverage();
            }
        });
    }
    
    if (checkButton) {
        checkButton.addEventListener('click', checkCoverage);
    }
}

/**
 * Check coverage for entered ZIP code
 */
function checkCoverage() {
    const zipInput = document.getElementById('zip-search');
    const resultElement = document.getElementById('coverage-result');
    
    if (!zipInput || !resultElement) return;
    
    const zipCode = zipInput.value.trim();
    
    // Validate ZIP code format
    if (!/^\d{5}$/.test(zipCode)) {
        showCoverageResult('Please enter a valid 5-digit ZIP code.', 'error');
        return;
    }
    
    // Check if ZIP is in coverage area
    const isCovered = COVERAGE_AREAS.zip_codes.includes(zipCode);
    const city = getCityForZip(zipCode);
    
    if (isCovered) {
        const message = `🎉 Great news! We provide pickup & delivery service in ${zipCode}${city ? ` (${city}, TX)` : ''}. 
                        <br><br>
                        <strong>What's next?</strong><br>
                        • Schedule your pickup online<br>
                        • Or call us at (972) 555-0123`;
        
        showCoverageResult(message, 'success');
        
        // Center map on the location if we have coordinates
        if (city && COVERAGE_AREAS.coordinates[city]) {
            centerMapOnLocation(COVERAGE_AREAS.coordinates[city]);
        }
        
        // Track successful coverage check
        if (typeof gtag !== 'undefined') {
            gtag('event', 'coverage_check', {
                event_category: 'engagement',
                event_label: 'covered_zip',
                value: zipCode
            });
        }
    } else {
        const message = `We don't currently serve ZIP code ${zipCode}, but we're expanding! 
                        <br><br>
                        <strong>Options:</strong><br>
                        • Request service in your area<br>
                        • Check nearby ZIP codes we serve<br>
                        • Call us to discuss options: <a href="tel:+14692229909" style="color: #059669; text-decoration: none; font-weight: 600;">(469) 222-9909</a>`;
        
        showCoverageResult(message, 'error');
        
        // Track uncovered ZIP check
        if (typeof gtag !== 'undefined') {
            gtag('event', 'coverage_check', {
                event_category: 'engagement',
                event_label: 'uncovered_zip',
                value: zipCode
            });
        }
    }
}

/**
 * Show coverage result
 */
function showCoverageResult(message, type) {
    const resultElement = document.getElementById('coverage-result');
    
    if (!resultElement) return;
    
    resultElement.innerHTML = message;
    resultElement.className = `coverage-result ${type}`;
    
    // Add animation
    resultElement.style.opacity = '0';
    setTimeout(() => {
        resultElement.style.opacity = '1';
    }, 100);
}

/**
 * Get city name for ZIP code
 */
function getCityForZip(zipCode) {
    const zipToCity = {
        "75069": "McKinney",
        "75070": "McKinney", 
        "75071": "McKinney",
        "75078": "Prosper",
        "75079": "Prosper",
        "75009": "Celina",
        "75033": "Frisco",
        "75034": "Frisco",
        "75035": "Frisco",
        "75036": "Frisco",
        "75023": "Plano",
        "75024": "Plano",
        "75025": "Plano",
        "75026": "Plano",
        "75074": "Plano",
        "75075": "Plano",
        "75082": "Plano",
        "75086": "Plano",
        "75093": "Plano",
        "75094": "Plano"
    };
    
    return zipToCity[zipCode] || null;
}

/**
 * Center map on specific location
 */
function centerMapOnLocation(coords) {
    if (!map) return;
    
    map.setCenter(coords);
    map.setZoom(12);
    
    // Add a temporary marker for the searched location
    const tempMarker = new google.maps.Marker({
        position: coords,
        map: map,
        title: 'Searched Location',
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" fill="#ffc100" stroke="#ffffff" stroke-width="2"/>
                    <circle cx="12" cy="12" r="4" fill="#000000"/>
                </svg>
            `),
            scaledSize: new google.maps.Size(24, 24),
            anchor: new google.maps.Point(12, 12)
        }
    });
    
    // Remove temporary marker after 5 seconds
    setTimeout(() => {
        if (tempMarker) {
            tempMarker.setMap(null);
        }
    }, 5000);
}

/**
 * Get driving directions to nearest service area
 */
function getDirections(zipCode) {
    if (!zipCode || !/^\d{5}$/.test(zipCode)) return;
    
    // For demo purposes, use McKinney as the main location
    const destination = "123 Main Street, McKinney, TX 75069";
    
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;
    
    window.open(directionsUrl, '_blank');
}

/**
 * Show all covered ZIP codes
 */
function showAllZipCodes() {
    const zipCodes = COVERAGE_AREAS.zip_codes.sort();
    const groupedZips = {};
    
    // Group ZIP codes by city
    zipCodes.forEach(zip => {
        const city = getCityForZip(zip);
        if (city) {
            if (!groupedZips[city]) {
                groupedZips[city] = [];
            }
            groupedZips[city].push(zip);
        }
    });
    
    let html = '<h3>We currently serve these ZIP codes:</h3><ul>';
    
    Object.entries(groupedZips).forEach(([city, zips]) => {
        html += `<li><strong>${city}:</strong> ${zips.join(', ')}</li>`;
    });
    
    html += '</ul>';
    
    const resultElement = document.getElementById('coverage-result');
    if (resultElement) {
        resultElement.innerHTML = html;
        resultElement.className = 'coverage-result info';
    }
}

/**
 * Check coverage for a specific city
 */
function checkCoverageForCity(city) {
    const resultElement = document.getElementById('coverage-result');
    if (!resultElement) return;
    
    const message = `🎉 We provide pickup & delivery service in ${city}, TX! 
                    <br><br>
                    <strong>What's next?</strong><br>
                    • Schedule your pickup online<br>
                    • Or call us at <a href="tel:+14692229909" style="color: #059669; text-decoration: none; font-weight: 600;">(469) 222-9909</a>`;
    
    showCoverageResult(message, 'success');
    
    // Track city coverage check
    if (typeof gtag !== 'undefined') {
        gtag('event', 'coverage_check', {
            event_category: 'engagement',
            event_label: 'city_coverage',
            value: city
        });
    }
}

// Global functions for HTML onclick handlers
window.checkCoverage = checkCoverage;
window.getDirections = getDirections;
window.showAllZipCodes = showAllZipCodes;
window.checkCoverageForCity = checkCoverageForCity;

// Initialize Google Maps when the API is loaded
window.initCoverageMap = initializeCoverageMap;
